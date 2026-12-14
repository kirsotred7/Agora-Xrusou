import { Mail, Phone } from "lucide-react";
import { BUSINESS, tel } from "@/config";
import { useSeo } from "@/lib/seo";
import { PageHead, Visit } from "@/components/Sections";

export default function Contact() {
  useSeo(
    "Επικοινωνία και ωράριο | Αγορά Χρυσού Χαλάνδρι",
    "Κολοκοτρώνη 4, Χαλάνδρι. Τηλέφωνο 693 758 9460. Ωράριο, χάρτης και ραντεβού.",
    "/epikoinonia",
  );
  return (
    <>
      <PageHead crumb="Επικοινωνία" title="Επικοινωνία" />
      <section className="container grid gap-6 pt-12 sm:grid-cols-3">
        <a href={tel(BUSINESS.mobileIntl)} className="rounded-2xl border border-rule bg-white p-5 hover:border-gold">
          <Phone className="text-gold" size={20} />
          <p className="mt-3 text-[14px] text-mute">Κινητό</p>
          <p className="num text-[20px] font-semibold">{BUSINESS.mobile}</p>
        </a>
        <a href={tel(BUSINESS.landlineIntl)} className="rounded-2xl border border-rule bg-white p-5 hover:border-gold">
          <Phone className="text-gold" size={20} />
          <p className="mt-3 text-[14px] text-mute">Σταθερό</p>
          <p className="num text-[20px] font-semibold">{BUSINESS.landline}</p>
        </a>
        <a href={`mailto:${BUSINESS.email}`} className="rounded-2xl border border-rule bg-white p-5 hover:border-gold">
          <Mail className="text-gold" size={20} />
          <p className="mt-3 text-[14px] text-mute">Email</p>
          <p className="break-all text-[16px] font-semibold">{BUSINESS.email}</p>
        </a>
      </section>
      <Visit />
    </>
  );
}
