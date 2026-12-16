import { useState, type FormEvent } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { BUSINESS, whatsappLink } from "@/config";
import { ITEMS } from "@/data/items";
import { useSeo } from "@/lib/seo";
import { PageHead } from "@/components/Sections";

/**
 * Online εκτίμηση χωρίς server: η φόρμα ετοιμάζει το μήνυμα και ο πελάτης
 * το στέλνει με WhatsApp (μαζί με φωτογραφίες) ή με email.
 */
export default function Estimate() {
  useSeo(
    "Online εκτίμηση χρυσού | Αγορά Χρυσού Χαλάνδρι",
    "Στείλτε φωτογραφίες από τα κοσμήματα ή τις λίρες σας και πάρτε δωρεάν πρώτη εκτίμηση, χωρίς δέσμευση.",
    "/ektimisi",
  );

  const [form, setForm] = useState({ name: "", phone: "", item: ITEMS[0].name, karat: "Δεν ξέρω", grams: "", notes: "" });
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setReady(false);
  };

  const message = [
    "Καλησπέρα, θα ήθελα μια εκτίμηση.",
    `Όνομα: ${form.name}`,
    `Τηλέφωνο: ${form.phone}`,
    `Είδος: ${form.item}`,
    `Καθαρότητα: ${form.karat}`,
    form.grams && `Βάρος περίπου: ${form.grams} g`,
    form.notes && `Σημειώσεις: ${form.notes}`,
  ]
    .filter(Boolean)
    .join("\n");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || form.phone.replace(/\D/g, "").length < 10) {
      setError("Συμπληρώστε το όνομά σας και ένα τηλέφωνο 10 ψηφίων για να σας καλέσουμε.");
      return;
    }
    setError("");
    setReady(true);
  };

  return (
    <>
      <PageHead
        crumb="Online εκτίμηση"
        title="Πάρτε μια πρώτη εκτίμηση χωρίς να έρθετε"
        intro="Πείτε μας τι έχετε και στείλτε φωτογραφίες. Σας απαντάμε με μια ενδεικτική τιμή, συνήθως την ίδια μέρα. Η εκτίμηση δεν σας δεσμεύει."
      />

      <section className="container grid gap-12 py-14 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={submit} noValidate className="rounded-[28px] border border-rule bg-white p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[14px] font-semibold">Όνομα</span>
              <input className="field" autoComplete="name" value={form.name} onChange={set("name")} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[14px] font-semibold">Τηλέφωνο</span>
              <input className="field num" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[14px] font-semibold">Τι θέλετε να πουλήσετε</span>
              <select className="field" value={form.item} onChange={set("item")}>
                {ITEMS.map((i) => (
                  <option key={i.slug}>{i.name}</option>
                ))}
                <option>Κάτι άλλο</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[14px] font-semibold">Καθαρότητα (σφραγίδα)</span>
              <select className="field" value={form.karat} onChange={set("karat")}>
                {["Δεν ξέρω", "375 (9K)", "585 (14K)", "750 (18K)", "916 (22K)", "999 (24K)", "Ασήμι 800", "Ασήμι 925"].map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[14px] font-semibold">Βάρος σε γραμμάρια, αν το ξέρετε</span>
              <input className="field num" inputMode="decimal" value={form.grams} onChange={set("grams")} />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[14px] font-semibold">Περιγραφή</span>
              <textarea
                className="field min-h-[110px]"
                placeholder="π.χ. 2 αλυσίδες και ένα δαχτυλίδι με πέτρα"
                value={form.notes}
                onChange={set("notes")}
              />
            </label>
          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-[15px] text-amber-900">
              {error}
            </p>
          )}

          {!ready ? (
            <button type="submit" className="btn-gold mt-6">Ετοιμάστε το μήνυμα</button>
          ) : (
            <div className="mt-6 rounded-2xl bg-paper p-5" aria-live="polite">
              <p className="font-semibold">Το μήνυμα είναι έτοιμο. Πώς θέλετε να το στείλετε;</p>
              <p className="mt-1 text-[15px] text-mute">
                {BUSINESS.whatsapp
                  ? "Με WhatsApp μπορείτε να επισυνάψετε και φωτογραφίες."
                  : "Επισυνάψτε στο email και τις φωτογραφίες από το κόσμημα και τη σφραγίδα του."}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {BUSINESS.whatsapp && (
                  <a className="btn-gold" href={whatsappLink(message)} target="_blank" rel="noreferrer">
                    <MessageCircle size={18} /> Αποστολή με WhatsApp
                  </a>
                )}
                <a
                  className={BUSINESS.whatsapp ? "btn-line" : "btn-gold"}
                  href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent("Online εκτίμηση")}&body=${encodeURIComponent(message)}`}
                >
                  <Mail size={18} /> Αποστολή με email
                </a>
              </div>
            </div>
          )}
        </form>

        <aside>
          <h2 className="text-[28px] leading-tight">Συμβουλές για καλές φωτογραφίες</h2>
          <ol className="mt-5 space-y-4">
            {[
              "Φωτογραφίστε στο φως της μέρας, πάνω σε λευκό χαρτί.",
              "Βγάλτε μία φωτογραφία κοντά στη σφραγίδα (585, 750 κ.λπ.).",
              "Για λίρες, φωτογραφίστε και τις δύο όψεις.",
              "Για ρολόγια, το καντράν και το πίσω καπάκι.",
            ].map((t, i) => (
              <li key={t} className="flex gap-4">
                <span className="num font-display text-[26px] leading-none text-gold">{i + 1}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[15px] text-mute">
            Προτιμάτε να μιλήσετε; Καλέστε στο <a className="link num" href={`tel:${BUSINESS.mobileIntl}`}>{BUSINESS.mobile}</a>.
          </p>
        </aside>
      </section>
    </>
  );
}
