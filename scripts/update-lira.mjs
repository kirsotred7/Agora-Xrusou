// Διαβάζει το πιο πρόσφατο δελτίο χρυσής λίρας της Τράπεζας της Ελλάδος
// και γράφει την τιμή ΑΓΟΡΑΣ στο src/data/lira.json.
// Τρέχει αυτόματα από το .github/workflows/lira.yml. Χειροκίνητα: node scripts/update-lira.mjs
// Αν κάτι δεν διαβάζεται σωστά σταματά με σφάλμα και μένει η προηγούμενη τιμή.
import { readFileSync, writeFileSync } from "node:fs";

// Στο GitHub η αιτία μιας αποτυχίας φαίνεται πάνω πάνω στη σελίδα της εκτέλεσης.
process.on("uncaughtException", (e) => {
  console.log(`::error::${e.message}`);
  process.exit(1);
});

const SITE = "https://www.bankofgreece.gr";
const BASE = "/kiries-leitourgies/agores/xrysos/deltia-timwn-xrysoy";
const FILE = "src/data/lira.json";

async function get(path) {
  for (let attempt = 1; ; attempt++) {
    try {
      const r = await fetch(SITE + path, { signal: AbortSignal.timeout(20_000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.text();
    } catch (e) {
      if (attempt === 3) throw new Error(`Η σελίδα ${path} δεν άνοιξε: ${e.message} ${e.cause?.code ?? ""}`);
      await new Promise((ok) => setTimeout(ok, 3_000));
    }
  }
}

// Η λίστα έχει το νεότερο δελτίο πρώτο.
const list = await get(`${BASE}/anazhthsh-deltiwn-timwn-xrysoy`);
const bulletin = list.match(/timh-xryshs-liras\?bulletin=([0-9a-f-]{36})/)?.[1];
if (!bulletin) throw new Error("Δεν βρέθηκε δελτίο στη λίστα.");

const text = (await get(`${BASE}/timh-xryshs-liras?bulletin=${bulletin}`))
  .replace(/<[^>]+>/g, " ")
  .replace(/&nbsp;|&#160;/g, " ")
  .replace(/\s+/g, " ");

const d = text.match(/Ισχύει από (\d{2})\/(\d{2})\/(\d{4})/);
// Οι στήλες του δελτίου: ΑΓΟΡΑ (τι πληρώνει η Τράπεζα), ΠΩΛΗΣΗ (τι χρεώνει).
const p = text.match(/Είδος συναλλαγής ΑΓΟΡΑ ΠΩΛΗΣΗ.*?Β\. ΛΙΡΑ ΑΓΓΛΙΑΣ.*?ΠΑΛΑΙΑΣ ΚΟΠΗΣ ([\d.]+,\d{2}) ([\d.]+,\d{2})/);
if (!d || !p) throw new Error("Άλλαξε η μορφή του δελτίου: δεν βρέθηκε ημερομηνία ή τιμή.");

const num = (s) => Number(s.replace(/\./g, "").replace(",", "."));
const [bogBuy, bogSell] = [num(p[1]), num(p[2])];
const date = `${d[3]}-${d[2]}-${d[1]}`;
const old = JSON.parse(readFileSync(FILE, "utf8"));

if (!(bogBuy > 0 && bogBuy < bogSell)) throw new Error(`Περίεργες τιμές: αγορά ${bogBuy}, πώληση ${bogSell}`);
if (Math.abs(bogBuy / old.bogBuy - 1) > 0.25) throw new Error(`Πολύ μεγάλη αλλαγή: ${old.bogBuy} → ${bogBuy}`);
if (date < old.date) throw new Error(`Το δελτίο (${date}) είναι παλιότερο από το αποθηκευμένο (${old.date}).`);

if (bulletin === old.bulletin && bogBuy === old.bogBuy) {
  console.log(`Καμία αλλαγή: ${bogBuy} € (${date})`);
} else {
  writeFileSync(FILE, JSON.stringify({ bogBuy, date, bulletin }, null, 2) + "\n");
  console.log(`Νέα τιμή: ${old.bogBuy} € → ${bogBuy} € (${date})`);
}
