import { useEffect } from "react";
import { FAQ } from "@/data/faq";
import { useSeo } from "@/lib/seo";
import { FaqList, FinalCta, PageHead } from "@/components/Sections";

export default function FaqPage() {
  useSeo(
    "Συχνές ερωτήσεις για πώληση χρυσού | Αγορά Χρυσού Χαλάνδρι",
    "Τι χρειάζομαι για να πουλήσω χρυσό; Πώς βγαίνει η τιμή; Αγοράζετε σπασμένα κοσμήματα; Όλες οι απαντήσεις.",
    "/syxnes-erotiseis",
  );

  // Δομημένα δεδομένα FAQ για τη Google
  useEffect(() => {
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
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
