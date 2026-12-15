// Το GitHub Pages δεν ξέρει τις σελίδες του React (π.χ. /times).
// Μετά το build αντιγράφουμε το index.html σε κάθε διαδρομή, ώστε
// κάθε σελίδα να ανοίγει κανονικά και η Google να τη βλέπει.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const index = join(dist, "index.html");

const itemsSrc = readFileSync("src/data/items.ts", "utf8");
const slugs = [...itemsSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);

const routes = [
  "times",
  "ektimisi",
  "pos-metrame",
  "syxnes-erotiseis",
  "epikoinonia",
  "aporrito",
  ...slugs.map((s) => `agorazoume/${s}`),
];

for (const r of routes) {
  mkdirSync(join(dist, r), { recursive: true });
  copyFileSync(index, join(dist, r, "index.html"));
}
// Άγνωστες διευθύνσεις: φορτώνει την εφαρμογή, που δείχνει "Η σελίδα δεν υπάρχει".
copyFileSync(index, join(dist, "404.html"));

console.log(`Αντιγράφηκαν ${routes.length} διαδρομές + 404.html`);
