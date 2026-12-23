import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, IdCard, MapPin, MessageCircle, Phone, Plus, Star } from "lucide-react";
import { BUSINESS, HOURS, PAYOUT, tel, viberLink, whatsappLink } from "@/config";
import { FAQ } from "@/data/faq";
import { DAY_NAMES, athensNow, formatSlots, openStatus, slotsFor, upcomingSpecial } from "@/lib/hours";
import {
  GOLD_KARATS,
  SILVER_GRADES,
  fmtEur,
  fmtTime,
  payoutGold,
  payoutSilver,
  payoutSovereign,
  usePrices,
} from "@/lib/prices";
import Hallmark from "./Hallmark";

/* ───────────── Κουμπιά επικοινωνίας ───────────── */
export function ContactButtons({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={tel(BUSINESS.mobileIntl)} className={dark ? "btn-light" : "btn-gold"}>
        <Phone size={18} /> Καλέστε <span className="num">{BUSINESS.mobile}</span>
      </a>
      <a
        href={BUSINESS.bookingUrl}
        target="_blank"
        rel="noreferrer"
        className={dark ? "btn border border-white/30 text-white hover:bg-white/10" : "btn-line"}
      >
        <CalendarDays size={18} /> Κλείστε ραντεβού
      </a>
    </div>
  );
}

export function OpenNow({ dark = false }: { dark?: boolean }) {
  const s = useMemo(openStatus, []);
  return (
    <span className={`inline-flex items-center gap-2 text-[15px] ${dark ? "text-white/80" : "text-mute"}`}>
      <span className={`h-2 w-2 rounded-full ${s.open ? "bg-emerald-500" : "bg-amber-500"}`} />
      {s.text}
    </span>
  );
}

/** Γκιλοσέ μοτίβο, όπως στα χαρτονομίσματα και τα πιστοποιητικά. */
function Guilloche() {
  return (
    <svg aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 text-brass/15" viewBox="0 0 200 200" fill="none" stroke="currentColor">
      {Array.from({ length: 14 }).map((_, i) => (
        <ellipse key={i} cx="100" cy="100" rx={95 - i * 3} ry={40 + i * 4} transform={`rotate(${i * 13} 100 100)`} />
      ))}
    </svg>
  );
}

/* ───────────── Πίνακας τιμής ημέρας (hero) ───────────── */
export function TodayPanel() {
  const { perGram, updatedAt, status } = usePrices();
  const gold = perGram.XAU;
  const loading = status === "loading";
  const rows = GOLD_KARATS.filter((k) => k.k !== "24K");

  return (
    <section
      aria-labelledby="today-title"
      className="relative overflow-hidden rounded-[28px] bg-forest p-6 text-white sm:p-8"
    >
      <Guilloche />

      <div className="relative">
        <h2 id="today-title" className="font-sans text-[15px] font-medium text-brass">
          Χρυσός σήμερα, ανά γραμμάριο
        </h2>
        <p className="num mt-1 font-display text-[54px] leading-none text-white sm:text-[64px]" aria-live="polite">
          {loading ? "…" : fmtEur(gold)}
        </p>
        <p className="mt-2 text-[13px] text-white/60">
          {status === "error"
            ? "Η τιμή δεν φόρτωσε. Καλέστε μας για την τιμή της ημέρας."
            : `Διεθνής τιμή 24K σε ευρώ, ανανεώνεται κάθε λεπτό.${updatedAt ? ` Ενημέρωση ${fmtTime(updatedAt)}.` : ""}`}
        </p>

        {PAYOUT.showPayout && (
          <>
            <p className="mt-6 border-t border-white/15 pt-4 text-[15px] text-white/80">Πληρώνουμε έως, ανά γραμμάριο:</p>
            <ul className="mt-2 divide-y divide-white/10">
              {rows.map((k) => (
                <li key={k.k} className="flex items-center gap-4 py-2.5">
                  <Hallmark value={k.fineness} tone="dark" size="sm" />
                  <span className="w-10 font-semibold">{k.k}</span>
                  <span className="hidden flex-1 text-[14px] text-white/55 sm:block">{k.label}</span>
                  <span className="num ml-auto text-[18px] font-semibold text-brass">
                    {gold ? fmtEur(payoutGold(gold, k.fineness)) : "…"}
                  </span>
                </li>
              ))}
              <li className="flex items-center gap-4 py-2.5">
                <Hallmark value="£" tone="dark" size="sm" />
                <span className="font-semibold">Λίρα Αγγλίας</span>
                <span className="num ml-auto text-[18px] font-semibold text-brass">
                  {gold ? fmtEur(payoutSovereign(gold)) : "…"}
                </span>
              </li>
            </ul>
          </>
        )}
        <Link to="/times#ypologismos" className="mt-5 inline-block font-medium text-brass underline decoration-brass/40 underline-offset-4 hover:decoration-brass">
          Υπολογίστε το δικό σας κομμάτι
        </Link>
      </div>
    </section>
  );
}

/* Ο ίδιος πίνακας για το ασήμι. Σε υπολογιστή απλώνεται σε δύο στήλες. */
export function SilverPanel() {
  const { perGram, updatedAt, status } = usePrices();
  const silver = perGram.XAG;

  return (
    <section
      aria-labelledby="silver-title"
      className="relative overflow-hidden rounded-[28px] bg-forest p-6 text-white sm:p-8"
    >
      <Guilloche />
      <div className="relative lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 id="silver-title" className="font-sans text-[15px] font-medium text-brass">
            Ασήμι σήμερα, ανά γραμμάριο
          </h2>
          <p className="num mt-1 font-display text-[54px] leading-none text-white sm:text-[64px]" aria-live="polite">
            {status === "loading" ? "…" : fmtEur(silver)}
          </p>
          <p className="mt-2 text-[13px] text-white/60">
            {status === "error"
              ? "Η τιμή δεν φόρτωσε. Καλέστε μας για την τιμή της ημέρας."
              : `Διεθνής τιμή καθαρού ασημιού σε ευρώ, ανανεώνεται κάθε λεπτό.${updatedAt ? ` Ενημέρωση ${fmtTime(updatedAt)}.` : ""}`}
          </p>
        </div>

        <div>
          {PAYOUT.showPayout && (
            <>
              <p className="mt-6 border-t border-white/15 pt-4 text-[15px] text-white/80 lg:mt-0 lg:border-t-0 lg:pt-0">
                Πληρώνουμε έως, ανά γραμμάριο:
              </p>
              <ul className="mt-2 divide-y divide-white/10">
                {SILVER_GRADES.map((g) => (
                  <li key={g.k} className="flex items-center gap-4 py-2.5">
                    <Hallmark value={g.fineness} tone="dark" size="sm" />
                    <span className="font-semibold">{g.label}</span>
                    <span className="num ml-auto whitespace-nowrap text-[18px] font-semibold text-brass">
                      {silver ? fmtEur(payoutSilver(silver, g.fineness)) : "…"}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <Link to="/times#ypologismos" className="mt-5 inline-block font-medium text-brass underline decoration-brass/40 underline-offset-4 hover:decoration-brass">
            Υπολογίστε το δικό σας κομμάτι
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Υπολογιστής ───────────── */
export function Calculator() {
  const { perGram } = usePrices();
  const [metal, setMetal] = useState<"gold" | "silver" | "sovereign">("gold");
  const [fineness, setFineness] = useState<number>(585);
  const [grams, setGrams] = useState("10");
  const qty = Math.max(0, parseFloat(grams.replace(",", ".")) || 0);

  const result =
    metal === "gold" && perGram.XAU
      ? payoutGold(perGram.XAU, fineness, qty)
      : metal === "silver" && perGram.XAG
        ? payoutSilver(perGram.XAG, fineness as keyof typeof PAYOUT.silver, qty)
        : metal === "sovereign" && perGram.XAU
          ? payoutSovereign(perGram.XAU, qty)
          : undefined;

  const grades = metal === "gold" ? GOLD_KARATS : SILVER_GRADES;

  const pickMetal = (m: typeof metal) => {
    setMetal(m);
    if (m === "gold") setFineness(585);
    if (m === "silver") setFineness(925);
    setGrams(m === "sovereign" ? "1" : "10");
  };

  return (
    <div id="ypologismos" className="scroll-mt-28 rounded-[28px] border border-rule bg-white p-6 sm:p-8">
      <h2 className="text-[30px] leading-tight">Πόσο αξίζει το κομμάτι σας;</h2>
      <p className="mt-1 text-mute">Διαλέξτε μέταλλο και καθαρότητα, γράψτε το βάρος.</p>

      <fieldset className="mt-6">
        <legend className="mb-2 text-[14px] font-semibold">Τι θέλετε να πουλήσετε</legend>
        <div className="inline-flex rounded-full border border-rule bg-paper p-1">
          {(
            [
              ["gold", "Χρυσό"],
              ["silver", "Ασήμι"],
              ["sovereign", "Λίρες"],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              onClick={() => pickMetal(m)}
              aria-pressed={metal === m}
              className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${metal === m ? "bg-forest text-white" : "text-ink hover:bg-white"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      {metal !== "sovereign" && (
        <fieldset className="mt-6">
          <legend className="mb-1 text-[14px] font-semibold">Καθαρότητα</legend>
          <p className="mb-3 text-[14px] text-mute">Ο αριθμός που είναι χαραγμένος μέσα στο κόσμημα.</p>
          <div className="flex flex-wrap gap-2">
            {grades.map((g) => (
              <button
                key={g.k}
                type="button"
                onClick={() => setFineness(g.fineness)}
                aria-pressed={fineness === g.fineness}
                className={`flex items-center gap-2 rounded-2xl border px-2.5 py-2 transition-colors ${fineness === g.fineness ? "border-gold bg-[#FBF6EA]" : "border-rule hover:border-ink/30"}`}
              >
                <Hallmark value={g.fineness} size="sm" />
                <span className="pr-1 text-[15px] font-semibold">{metal === "gold" ? g.k : `${g.k}‰`}</span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:items-end">
        <label className="block">
          <span className="mb-2 block text-[14px] font-semibold">{metal === "sovereign" ? "Πόσες λίρες" : "Βάρος σε γραμμάρια"}</span>
          <input
            inputMode="decimal"
            className="field num text-[20px]"
            value={grams}
            onChange={(e) => setGrams(e.target.value.replace(/[^\d.,]/g, ""))}
          />
        </label>
        <div className="rounded-2xl bg-paper px-5 py-4" aria-live="polite">
          <p className="text-[14px] text-mute">{PAYOUT.showPayout ? "Ενδεικτικά σας πληρώνουμε έως" : "Αξία μετάλλου"}</p>
          <p className="num font-display text-[40px] leading-tight text-gold">{fmtEur(result)}</p>
        </div>
      </div>
      <p className="mt-4 text-[13px] leading-snug text-mute">
        Η τελική τιμή βγαίνει στο κατάστημα, αφού ζυγίσουμε και ελέγξουμε το κομμάτι μπροστά σας. Πέτρες και μη πολύτιμα μέρη
        αφαιρούνται από το βάρος.
      </p>
    </div>
  );
}

/* ───────────── Διαδικασία ───────────── */
export function Process() {
  const steps = [
    ["Φέρτε τα κομμάτια σας", "Με ή χωρίς ραντεβού. Μαζί και την ταυτότητά σας."],
    ["Ζυγίζουμε μπροστά σας", "Σε πιστοποιημένη ζυγαριά. Ελέγχουμε σφραγίδα και καθαρότητα."],
    ["Σας λέμε την προσφορά", "Σας δείχνουμε πώς βγαίνει το ποσό. Δεν σας δεσμεύει."],
    ["Πληρώνεστε επί τόπου", "Αν συμφωνήσετε, η πληρωμή γίνεται αμέσως."],
  ];
  return (
    <section className="container py-20">
      <h2 className="max-w-[20ch] text-[38px] leading-tight sm:text-[46px]">Τι γίνεται όταν έρθετε</h2>
      <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([t, d], i) => (
          <li key={t} className="border-t-2 border-ink pt-4">
            <span className="num font-display text-[34px] leading-none text-gold">{i + 1}</span>
            <h3 className="mt-3 font-sans text-[19px] font-semibold">{t}</h3>
            <p className="mt-1 text-mute">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ───────────── Κριτικές ───────────── */
// Πραγματικές κριτικές από το Google. Προσθέστε νέες εδώ όσο έρχονται.
const REVIEWS = [
  { name: "Ελένη Τ.", text: "Πολύ ευγενικοί άνθρωποι, πολύ καλές τιμές. Θα το ξαναεπισκεφτώ σίγουρα." },
  { name: "Magda A.", text: "Ευγενικοί κύριοι. Πολύ εξυπηρετικοί και με καλές τιμές. Θα τους ξαναεπισκεφθώ σίγουρα όταν χρειαστεί." },
  { name: "G. G.", text: "Πολύ καλές τιμές και πολύ ευγενικός κύριος." },
];

export function Reviews() {
  return (
    <section className="border-y border-rule bg-white">
      <div className="container grid gap-10 py-20 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-[38px] leading-tight">Τι λένε οι πελάτες μας</h2>
          <p className="mt-3 flex items-center gap-2 text-mute">
            <span className="flex text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            5,0 στο Google
          </p>
          <a href={BUSINESS.reviewsUrl} target="_blank" rel="noreferrer" className="link mt-4 inline-block">
            Όλες οι κριτικές στο Google
          </a>
        </div>
        <ul className="grid gap-8 sm:grid-cols-3">
          {REVIEWS.map((r) => (
            <li key={r.name}>
              <blockquote className="font-display text-[21px] leading-snug">«{r.text}»</blockquote>
              <p className="mt-3 text-[14px] text-mute">{r.name}, στο Google</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── Ωράριο & χάρτης ───────────── */
export function HoursTable() {
  const { day: today, date } = athensNow();
  const order = [1, 2, 3, 4, 5, 6, 0];
  const special = upcomingSpecial();
  return (
    <>
      <table className="w-full text-[16px]">
        <caption className="sr-only">Ωράριο καταστήματος</caption>
        <tbody>
          {order.map((d) => (
            <tr key={d} className={`border-b border-rule last:border-0 ${d === today ? "font-semibold text-ink" : "text-mute"}`}>
              <th scope="row" className="py-2 pr-4 text-left font-[inherit]">
                {DAY_NAMES[d]}
                {d === today && <span className="ml-2 rounded-full bg-gold/15 px-2 py-0.5 text-[12px] text-gold">σήμερα</span>}
              </th>
              {/* σήμερα δείχνουμε το πραγματικό ωράριο της μέρας (μαζί με τυχόν έκτακτο) */}
              <td className="num py-2 text-right">{formatSlots(d === today ? slotsFor(date, d) : HOURS[d])}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {special.length > 0 && (
        <div className="mt-4 rounded-2xl border border-gold/40 bg-[#FBF6EA] px-4 py-3">
          <p className="text-[15px] font-semibold">Ωράριο γιορτών</p>
          <ul className="mt-1 text-[15px]">
            {special.map((s) => (
              <li key={s.label} className="num flex justify-between gap-4">
                <span>{s.label}</span>
                <span>{formatSlots(s.slots)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export function Visit() {
  return (
    <section className="container grid gap-10 py-20 lg:grid-cols-2">
      <div>
        <h2 className="text-[38px] leading-tight sm:text-[46px]">Θα μας βρείτε στο κέντρο του Χαλανδρίου</h2>
        <p className="mt-4 flex items-start gap-2 text-[18px]">
          <MapPin className="mt-1 shrink-0 text-gold" size={20} />
          {BUSINESS.street}, {BUSINESS.postcode} {BUSINESS.city}
        </p>
        <div className="mt-2">
          <OpenNow />
        </div>
        <div className="mt-6 max-w-md">
          <HoursTable />
          <p className="mt-3 text-[14px] text-mute">Εκτός ωραρίου εξυπηρετούμε με ραντεβού, κατόπιν τηλεφωνικής επικοινωνίας.</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer" className="btn-line">
            <MapPin size={18} /> Οδηγίες στο Google Maps
          </a>
          {BUSINESS.whatsapp && (
            <a href={whatsappLink("Καλησπέρα, θα ήθελα πληροφορίες για πώληση χρυσού.")} target="_blank" rel="noreferrer" className="btn-line">
              <MessageCircle size={18} /> WhatsApp
            </a>
          )}
          {BUSINESS.viber && (
            <a href={viberLink()} className="btn-line">
              <MessageCircle size={18} /> Viber
            </a>
          )}
        </div>
        <p className="mt-8 flex max-w-md items-start gap-3 rounded-2xl bg-white p-4 text-[15px] text-mute">
          <IdCard className="mt-0.5 shrink-0 text-gold" size={20} />
          Φέρτε μαζί την αστυνομική ταυτότητα ή το διαβατήριό σας. Τα στοιχεία σας καταγράφονται όπως ορίζει ο νόμος και μένουν
          εμπιστευτικά.
        </p>
      </div>
      <div className="min-h-[360px] overflow-hidden rounded-[28px] border border-rule bg-white">
        <iframe
          title="Χάρτης: Κολοκοτρώνη 4, Χαλάνδρι"
          src={BUSINESS.mapEmbedUrl}
          className="h-full min-h-[360px] w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

/* ───────────── Ερωτήσεις ───────────── */
export function FaqList({ limit }: { limit?: number }) {
  const items = limit ? FAQ.slice(0, limit) : FAQ;
  return (
    <div className="divide-y divide-rule border-y border-rule">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[19px] font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus className="shrink-0 text-gold transition-transform group-open:rotate-45" size={22} />
          </summary>
          <p className="max-w-[62ch] pb-6 text-mute">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* ───────────── Τελικό κάλεσμα ───────────── */
export function FinalCta() {
  return (
    <section className="bg-forest">
      <div className="container flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="max-w-[22ch] text-[34px] leading-tight text-white sm:text-[42px]">
            Έχετε κάτι να πουλήσετε; Η εκτίμηση είναι δωρεάν.
          </h2>
          <div className="mt-3">
            <OpenNow dark />
          </div>
        </div>
        <ContactButtons dark />
      </div>
    </section>
  );
}

/* ───────────── Τίτλος εσωτερικής σελίδας ───────────── */
export function PageHead({ title, intro, crumb }: { title: string; intro?: string; crumb?: string }) {
  return (
    <div className="border-b border-rule">
      <div className="container py-12 sm:py-16">
        <nav aria-label="Διαδρομή" className="mb-4 text-[14px] text-mute">
          <Link to="/" className="hover:text-ink">Αρχική</Link>
          {crumb && <> / <span>{crumb}</span></>}
        </nav>
        <h1 className="max-w-[22ch] text-[40px] leading-[1.08] sm:text-[56px]">{title}</h1>
        {intro && <p className="mt-5 max-w-[60ch] text-[19px] text-mute">{intro}</p>}
      </div>
    </div>
  );
}
