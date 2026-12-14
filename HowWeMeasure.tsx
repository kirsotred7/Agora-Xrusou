import { useSeo } from "@/lib/seo";
import Hallmark from "@/components/Hallmark";
import { FinalCta, PageHead } from "@/components/Sections";
import { GOLD_KARATS } from "@/lib/prices";

export default function HowWeMeasure() {
  useSeo(
    "Πώς μετράμε τον χρυσό | Αγορά Χρυσού Χαλάνδρι",
    "Πώς ζυγίζουμε, πώς ελέγχουμε την καθαρότητα και πώς βγαίνει η τιμή που σας προσφέρουμε για τον χρυσό σας.",
    "/pos-metrame",
  );

  return (
    <>
      <PageHead
        crumb="Πώς μετράμε"
        title="Πώς βγαίνει η τιμή που σας προσφέρουμε"
        intro="Δεν υπάρχει μυστικό. Η τιμή βγαίνει από τρία πράγματα, και τα ελέγχουμε όλα μπροστά σας."
      />

      <section className="container py-14">
        <div className="rounded-[28px] bg-forest p-6 text-center text-white sm:p-10">
          <p className="font-display text-[26px] leading-snug sm:text-[38px]">
            Καθαρό βάρος <span className="text-brass">×</span> καθαρότητα <span className="text-brass">×</span> τιμή ημέρας
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-3">
          <div>
            <h2 className="text-[28px]">Καθαρό βάρος</h2>
            <p className="mt-3 text-mute">
              Ζυγίζουμε σε πιστοποιημένη ζυγαριά ακριβείας, με την οθόνη γυρισμένη προς εσάς. Από το βάρος αφαιρούνται πέτρες,
              ελατήρια, ατσάλινα κουμπώματα και ό,τι δεν είναι πολύτιμο μέταλλο.
            </p>
          </div>
          <div>
            <h2 className="text-[28px]">Καθαρότητα</h2>
            <p className="mt-3 text-mute">
              Διαβάζουμε τη σφραγίδα και την επιβεβαιώνουμε με δοκιμή οξέος ή ηλεκτρονικό μετρητή. Αν το κομμάτι δεν έχει σφραγίδα,
              ο έλεγχος δείχνει τα πραγματικά καράτια.
            </p>
          </div>
          <div>
            <h2 className="text-[28px]">Τιμή ημέρας</h2>
            <p className="mt-3 text-mute">
              Η διεθνής τιμή του χρυσού αλλάζει κάθε λεπτό. Τη βλέπετε στο πάνω μέρος κάθε σελίδας του site, και την ίδια βλέπουμε
              κι εμείς τη στιγμή της εκτίμησης.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-rule bg-white">
        <div className="container py-16">
          <h2 className="text-[34px]">Τι σημαίνει η σφραγίδα</h2>
          <p className="mt-2 max-w-[60ch] text-mute">
            Μέσα σε κάθε κόσμημα υπάρχει ένας μικρός αριθμός. Δείχνει πόσα χιλιοστά του βάρους είναι καθαρός χρυσός.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {GOLD_KARATS.map((k) => (
              <li key={k.k} className="flex items-center gap-4 lg:flex-col lg:items-start">
                <Hallmark value={k.fineness} size="lg" />
                <div>
                  <p className="font-semibold">{k.k}, {(k.fineness / 10).toLocaleString("el-GR")}% χρυσός</p>
                  <p className="text-[15px] text-mute">{k.label}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container grid gap-10 py-16 lg:grid-cols-2">
        <h2 className="text-[34px] leading-tight">Τι δεν μπορούμε να σας πούμε επί τόπου</h2>
        <div className="prose-shop text-mute">
          <p>
            Για μεγάλα διαμάντια χωρίς πιστοποιητικό, η ακριβής αξία χρειάζεται γεμολογικό εργαστήριο. Θα σας πούμε τι βλέπουμε και
            αν αξίζει να πάρετε πιστοποίηση πριν πουλήσετε.
          </p>
          <p>Αν ένα κομμάτι αξίζει περισσότερο ως αντίκα ή συλλεκτικό, θα σας το πούμε, ακόμη κι αν τελικά δεν το αγοράσουμε εμείς.</p>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
