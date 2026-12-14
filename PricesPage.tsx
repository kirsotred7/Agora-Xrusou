import { PAYOUT } from "@/config";
import { useSeo } from "@/lib/seo";
import Hallmark from "@/components/Hallmark";
import { Calculator, FinalCta, PageHead } from "@/components/Sections";
import {
  GOLD_KARATS,
  SILVER_GRADES,
  SOVEREIGN_FINE_G,
  fmtEur,
  fmtTime,
  payoutGold,
  payoutSilver,
  payoutSovereign,
  usePrices,
} from "@/lib/prices";

export default function PricesPage() {
  useSeo(
    "Τιμή χρυσού σήμερα ανά γραμμάριο | Αγορά Χρυσού Χαλάνδρι",
    "Ζωντανή τιμή χρυσού, ασημιού και λίρας σε ευρώ ανά γραμμάριο. Πίνακας τιμών αγοράς ανά καράτι και υπολογιστής αξίας.",
    "/times",
  );
  const { perGram, updatedAt } = usePrices();
  const show = PAYOUT.showPayout;

  return (
    <>
      <PageHead
        crumb="Τιμές"
        title="Τιμή χρυσού και ασημιού σήμερα"
        intro="Οι τιμές ανανεώνονται κάθε λεπτό από τη διεθνή αγορά και μετατρέπονται σε ευρώ ανά γραμμάριο. Έτσι ξέρετε τι να περιμένετε πριν έρθετε."
      />

      <section className="container grid gap-10 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-[30px]">Χρυσός</h2>
          <table className="mt-4 w-full">
            <thead>
              <tr className="border-b-2 border-ink text-left text-[14px] text-mute">
                <th className="py-2 font-medium">Καθαρότητα</th>
                <th className="py-2 text-right font-medium">Διεθνής τιμή / g</th>
                {show && <th className="py-2 text-right font-medium">Πληρώνουμε έως / g</th>}
              </tr>
            </thead>
            <tbody>
              {GOLD_KARATS.map((k) => (
                <tr key={k.k} className="border-b border-rule">
                  <td className="flex items-center gap-3 py-3">
                    <Hallmark value={k.fineness} size="sm" />
                    <span className="font-semibold">{k.k}</span>
                  </td>
                  <td className="num py-3 text-right">{perGram.XAU ? fmtEur(perGram.XAU * (k.fineness / 1000)) : "…"}</td>
                  {show && (
                    <td className="num py-3 text-right font-semibold text-gold">
                      {perGram.XAU ? fmtEur(payoutGold(perGram.XAU, k.fineness)) : "…"}
                    </td>
                  )}
                </tr>
              ))}
              <tr className="border-b border-rule">
                <td className="flex items-center gap-3 py-3">
                  <Hallmark value="£" size="sm" />
                  <span className="font-semibold">Λίρα Αγγλίας</span>
                </td>
                <td className="num py-3 text-right">{perGram.XAU ? fmtEur(perGram.XAU * SOVEREIGN_FINE_G) : "…"}</td>
                {show && (
                  <td className="num py-3 text-right font-semibold text-gold">
                    {perGram.XAU ? fmtEur(payoutSovereign(perGram.XAU)) : "…"}
                  </td>
                )}
              </tr>
            </tbody>
          </table>
        </div>

        <div>
          <h2 className="text-[30px]">Ασήμι</h2>
          <table className="mt-4 w-full">
            <thead>
              <tr className="border-b-2 border-ink text-left text-[14px] text-mute">
                <th className="py-2 font-medium">Καθαρότητα</th>
                <th className="py-2 text-right font-medium">Διεθνής τιμή / g</th>
                {show && <th className="py-2 text-right font-medium">Πληρώνουμε έως / g</th>}
              </tr>
            </thead>
            <tbody>
              {SILVER_GRADES.map((k) => (
                <tr key={k.k} className="border-b border-rule">
                  <td className="flex items-center gap-3 py-3">
                    <Hallmark value={k.fineness} size="sm" />
                    <span className="text-mute">{k.label}</span>
                  </td>
                  <td className="num py-3 text-right">{perGram.XAG ? fmtEur(perGram.XAG * (k.fineness / 1000)) : "…"}</td>
                  {show && (
                    <td className="num py-3 text-right font-semibold text-gold">
                      {perGram.XAG ? fmtEur(payoutSilver(perGram.XAG, k.fineness)) : "…"}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 text-[14px] text-mute">
            {updatedAt && <>Τελευταία ενημέρωση {fmtTime(updatedAt)}. </>}
            Οι τιμές είναι ενδεικτικές. Η τελική προσφορά δίνεται στο κατάστημα, μετά το ζύγισμα και τον έλεγχο.
          </p>
        </div>
      </section>

      <section className="container pb-20">
        <Calculator />
      </section>

      <section className="border-t border-rule bg-white">
        <div className="container grid gap-10 py-16 lg:grid-cols-2">
          <div>
            <h2 className="text-[34px] leading-tight">Γιατί δίνουμε «έως» και όχι ακριβή τιμή;</h2>
          </div>
          <div className="prose-shop text-mute">
            <p>
              Ένα κόσμημα που γράφει 585 μπορεί να έχει κουμπώματα από άλλο μέταλλο, πέτρες ή κόλληση. Αυτά αφαιρούνται από το
              βάρος, γι' αυτό η τελική τιμή βγαίνει αφού το ζυγίσουμε και το ελέγξουμε μπροστά σας.
            </p>
            <p>
              Αντίθετα, ένα επώνυμο κόσμημα ή ένα συλλεκτικό νόμισμα μπορεί να αξίζει περισσότερο από τον χρυσό του. Σε αυτή την
              περίπτωση σας το λέμε και σας κάνουμε μεγαλύτερη προσφορά.
            </p>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
