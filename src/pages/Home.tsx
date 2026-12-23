import { Link } from "react-router-dom";
import { ITEMS } from "@/data/items";
import { BUSINESS } from "@/config";
import { useSeo } from "@/lib/seo";
import {
  Calculator,
  ContactButtons,
  FaqList,
  FinalCta,
  OpenNow,
  Process,
  Reviews,
  SilverPanel,
  TodayPanel,
  Visit,
} from "@/components/Sections";

export default function Home() {
  useSeo(
    "Αγορά Χρυσού Χαλάνδρι | Δωρεάν εκτίμηση, άμεση πληρωμή",
    "Αγορά χρυσού και ασημιού στο Χαλάνδρι, Κολοκοτρώνη 4. Ζωντανή τιμή χρυσού, δωρεάν εκτίμηση μπροστά σας και πληρωμή επί τόπου. Λίρες, κοσμήματα, ασημικά, ρολόγια.",
    "/",
  );

  return (
    <>
      {/* HERO: η τιμή της ημέρας είναι το πρώτο πράγμα που βλέπει ο επισκέπτης */}
      <section className="container grid items-center gap-10 pb-6 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-10 lg:pt-20">
        <div>
          <h1 className="text-[30px] leading-[1.1] sm:text-[42px] lg:text-[47px]">
            Αγορά Χρυσού στο κέντρο του Χαλανδρίου.
            <br />
            Είμαστε κοντά σας από το 2012.
          </h1>
          <p className="mt-6 max-w-[52ch] text-[19px] leading-relaxed text-mute">
            Ζυγίζουμε και ελέγχουμε τα κοσμήματά σας, σας εξηγούμε πώς βγαίνει η προσφορά και πληρώνεστε επί τόπου.
            Η εκτίμηση είναι δωρεάν και δεν σας δεσμεύει.
          </p>
          <div className="mt-8">
            <ContactButtons />
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <OpenNow />
            <span className="text-[15px] text-mute">{BUSINESS.street}, {BUSINESS.city}</span>
          </div>
        </div>
        <TodayPanel />
      </section>
      <div className="container pb-12 sm:pb-16 lg:pb-20">
        <SilverPanel />
      </div>

      {/* ΤΙ ΑΓΟΡΑΖΟΥΜΕ */}
      <section className="border-y border-rule bg-white">
        <div className="container py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="max-w-[18ch] text-[38px] leading-tight sm:text-[46px]">Τι αγοράζουμε</h2>
            <p className="max-w-[44ch] text-mute">
              Σε οποιαδήποτε κατάσταση: σπασμένα, μονά, παλιά. Αν δεν είστε σίγουροι τι έχετε, ελάτε να το εκτιμήσουμε δωρεάν.
            </p>
          </div>
          <ul className="mt-10 grid border-t border-rule md:grid-cols-2">
            {ITEMS.map((i) => (
              <li key={i.slug} className="border-b border-rule md:odd:border-r md:odd:pr-10 md:even:pl-10">
                <Link to={`/agorazoume/${i.slug}`} className="group block py-6">
                  <h3 className="text-[26px] group-hover:text-gold">{i.name}</h3>
                  <p className="mt-1 text-mute">{i.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process />

      {/* ΥΠΟΛΟΓΙΣΤΗΣ + ΡΑΝΤΕΒΟΥ */}
      <section className="container grid gap-10 pb-20 lg:grid-cols-[1.4fr_1fr]">
        <Calculator />
        <div className="flex flex-col justify-center rounded-[28px] border border-dashed border-gold/50 p-6 sm:p-8">
          <h2 className="text-[30px] leading-tight">Δεν ξέρετε τι καράτια είναι;</h2>
          <p className="mt-3 text-mute">
            Φέρτε το κόσμημα στο κατάστημα. Το ελέγχουμε και το ζυγίζουμε μπροστά σας, δωρεάν και χωρίς δέσμευση.
          </p>
          <a href={BUSINESS.bookingUrl} target="_blank" rel="noreferrer" className="btn-gold mt-6 self-start">
            Κλείστε ραντεβού
          </a>
        </div>
      </section>

      <Reviews />
      <Visit />

      <section className="container pb-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-[38px] leading-tight">Συχνές ερωτήσεις</h2>
            <Link to="/syxnes-erotiseis" className="link mt-4 inline-block">Όλες οι ερωτήσεις</Link>
          </div>
          <FaqList limit={5} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
