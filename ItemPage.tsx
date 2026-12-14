import { Link, useParams } from "react-router-dom";
import { Check, Lightbulb } from "lucide-react";
import { ITEMS, itemBySlug } from "@/data/items";
import { useSeo } from "@/lib/seo";
import { ContactButtons, FinalCta, PageHead } from "@/components/Sections";
import NotFound from "./NotFound";

export default function ItemPage() {
  const { slug } = useParams();
  const item = itemBySlug(slug);
  useSeo(item?.title ?? "Σελίδα δεν βρέθηκε", item?.description ?? "", `/agorazoume/${slug ?? ""}`);
  if (!item) return <NotFound />;

  const others = ITEMS.filter((i) => i.slug !== item.slug);

  return (
    <>
      <PageHead crumb={item.name} title={item.h1} intro={item.intro} />

      <section className="container grid gap-12 py-14 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="text-[30px]">Τι αγοράζουμε</h2>
          <ul className="mt-5 space-y-3">
            {item.accept.map((a) => (
              <li key={a} className="flex gap-3">
                <Check className="mt-1 shrink-0 text-gold" size={20} />
                <span>{a}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-[30px]">Πώς βγαίνει η τιμή</h2>
          <p className="mt-3 max-w-[62ch] text-mute">{item.pricing}</p>
          <Link to="/times" className="link mt-3 inline-block">Δείτε τις τιμές της ημέρας</Link>

          <div className="mt-10 flex max-w-[62ch] gap-3 rounded-2xl bg-white p-5">
            <Lightbulb className="mt-0.5 shrink-0 text-gold" size={22} />
            <p>{item.tip}</p>
          </div>

          <div className="mt-10">
            <ContactButtons />
          </div>
        </div>

        <aside className="lg:border-l lg:border-rule lg:pl-10">
          <h2 className="font-sans text-[16px] font-semibold">Αγοράζουμε επίσης</h2>
          <ul className="mt-3 divide-y divide-rule">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/agorazoume/${o.slug}`} className="block py-3 hover:text-gold">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/ektimisi" className="btn-line mt-6 w-full">Ζητήστε online εκτίμηση</Link>
        </aside>
      </section>

      <FinalCta />
    </>
  );
}
