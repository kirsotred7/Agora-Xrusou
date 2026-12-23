import { useEffect } from "react";
import { faqLd } from "@/data/faq";
import { useSeo } from "@/lib/seo";
import { FaqList, FinalCta, PageHead } from "@/components/Sections";

export default function FaqPage() {
  useSeo(
    "Συχνές ερωτήσεις για πώληση χρυσού | Αγορά Χρυσού Χαλάνδρι",
    "Τι χρειάζομαι για να πουλήσω χρυσό; Πώς βγαίνει η τιμή; Αγοράζετε σπασμένα κοσμήματα; Όλες οι απαντήσεις.",
    "/syxnes-erotiseis",
  );

  // Στο έτοιμο HTML υπάρχει ήδη (scripts/prerender.mjs)
  useEffect(() => {
    document.getElementById("faq-ld")?.remove();
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.text = JSON.stringify(faqLd());
    document.head.appendChild(s);
    return () => s.remove();
  }, []);

  return (
    <>
      <PageHead crumb="Συχνές ερωτήσεις" title="Συχνές ερωτήσεις" intro="Ό,τι μας ρωτούν πιο συχνά πριν πουλήσουν χρυσό ή ασήμι." />
      <section className="container max-w-4xl py-14">
        <FaqList />
      </section>
      <FinalCta />
    </>
  );
}
