import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CalendarDays, ChevronDown, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { AREAS, BUSINESS, tel, viberLink, whatsappLink } from "@/config";
import { ITEMS } from "@/data/items";
import { fmtEur, fmtTime, usePrices } from "@/lib/prices";

function PriceBar() {
  const { perGram, updatedAt, status } = usePrices();
  const rows: [string, number | undefined][] = [
    ["Χρυσός", perGram.XAU],
    ["Ασήμι", perGram.XAG],
    ["Πλατίνα", perGram.XPT],
    ["Παλλάδιο", perGram.XPD],
  ];
  // Μία "λωρίδα" με όλες τις τιμές. Την επαναλαμβάνουμε δύο φορές
  // ώστε η κίνηση από δεξιά προς αριστερά να μη σταματά ποτέ.
  const strip = (hidden: boolean) => (
    <div className="flex shrink-0 items-center gap-x-8 pr-8" aria-hidden={hidden || undefined}>
      <span className="flex items-center gap-2 text-brass">
        <span className={`h-1.5 w-1.5 rounded-full ${status === "ok" ? "bg-emerald-400" : "bg-white/40"}`} />
        Διεθνής τιμή ανά γραμμάριο
      </span>
      {status === "error" ? (
        <span>Οι τιμές δεν φόρτωσαν. Καλέστε μας για την τιμή της ημέρας.</span>
      ) : (
        rows.map(([label, v]) => (
          <span key={label} className="num">
            {label} <strong className="font-semibold text-white">{status === "loading" ? "…" : fmtEur(v)}</strong>
          </span>
        ))
      )}
      {updatedAt && <span className="text-white/55">Ενημέρωση {fmtTime(updatedAt)}</span>}
    </div>
  );

  return (
    <div className="ticker overflow-hidden whitespace-nowrap bg-forest py-2 text-[13px] text-white/85">
      <div className="ticker-track flex w-max">
        {/* 6 αντίγραφα: η μισή λωρίδα (3) γεμίζει και τις πολύ φαρδιές οθόνες */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="contents">{strip(i > 0)}</div>
        ))}
      </div>
    </div>
  );
}

const NAV = [
  { to: "/times", label: "Τιμές" },
  { to: "/pos-metrame", label: "Πώς μετράμε" },
  { to: "/syxnes-erotiseis", label: "Ερωτήσεις" },
  { to: "/epikoinonia", label: "Επικοινωνία" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const [buyOpen, setBuyOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
    setBuyOpen(false);
  }, [pathname]);

  const navCls = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3 py-2 text-[15px] font-medium hover:bg-ink/5 ${isActive ? "text-gold" : "text-ink"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur">
      <div className="container flex h-[68px] items-center justify-between gap-4">
        <Link to="/" className="flex items-baseline gap-2 whitespace-nowrap leading-none" aria-label={`${BUSINESS.name}, αρχική`}>
          <span className="font-display text-[20px] sm:text-[24px] text-ink">Αγορά Χρυσού</span>
          <span className="font-display text-[20px] sm:text-[24px] text-gold">Χαλανδρίου</span>
        </Link>

        <nav className="hidden items-center gap-1 whitespace-nowrap xl:flex" aria-label="Κύριο μενού">
          <div className="relative" onMouseLeave={() => setBuyOpen(false)}>
            <button
              className="flex items-center gap-1 rounded-full px-3 py-2 text-[15px] font-medium hover:bg-ink/5"
              aria-expanded={buyOpen}
              onClick={() => setBuyOpen((v) => !v)}
              onMouseEnter={() => setBuyOpen(true)}
            >
              Αγοράζουμε <ChevronDown size={16} className={`transition-transform ${buyOpen ? "rotate-180" : ""}`} />
            </button>
            {buyOpen && (
              <div className="absolute left-0 top-full w-72 pt-2">
                <ul className="rounded-xl border border-rule bg-white p-2 shadow-lg shadow-forest/10">
                  {ITEMS.map((i) => (
                    <li key={i.slug}>
                      <Link to={`/agorazoume/${i.slug}`} className="block rounded-lg px-3 py-2 text-[15px] hover:bg-paper">
                        {i.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={navCls}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={tel(BUSINESS.mobileIntl)} className="btn-gold hidden whitespace-nowrap !py-2.5 sm:inline-flex">
            <Phone size={17} /> <span className="num">{BUSINESS.mobile}</span>
          </a>
          <button
            className="rounded-full p-2.5 hover:bg-ink/5 xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-rule bg-paper xl:hidden" aria-label="Μενού κινητού">
          <div className="container grid gap-6 py-6 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-[13px] text-mute">Αγοράζουμε</p>
              <ul className="space-y-1">
                {ITEMS.map((i) => (
                  <li key={i.slug}>
                    <Link to={`/agorazoume/${i.slug}`} className="block py-1.5 text-[17px]">
                      {i.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="space-y-1">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="block py-1.5 text-[17px] font-medium">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-forest pb-24 text-white/80 sm:pb-0">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-[26px] text-white">{BUSINESS.name}</p>
          <address className="mt-3 not-italic leading-7">
            {BUSINESS.street}, {BUSINESS.postcode} {BUSINESS.city}
            <br />
            Κινητό <a className="num text-brass hover:underline" href={tel(BUSINESS.mobileIntl)}>{BUSINESS.mobile}</a>
            <br />
            Σταθερό <a className="num text-brass hover:underline" href={tel(BUSINESS.landlineIntl)}>{BUSINESS.landline}</a>
            <br />
            <a className="break-all text-brass hover:underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          </address>
        </div>
        <div>
          <p className="mb-3 font-semibold text-white">Αγοράζουμε</p>
          <ul className="space-y-1.5">
            {ITEMS.map((i) => (
              <li key={i.slug}>
                <Link className="hover:text-brass" to={`/agorazoume/${i.slug}`}>{i.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold text-white">Εξυπηρετούμε στον χώρο σας</p>
          <p className="leading-7">{AREAS.join(", ")} και όλα τα βόρεια προάστια.</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-5 text-[13px] text-white/55 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.legalName || BUSINESS.name}
            {BUSINESS.afm && <> · ΑΦΜ {BUSINESS.afm}</>}
            {BUSINESS.licence && <> · Άδεια λειτουργίας {BUSINESS.licence}</>}
          </p>
          <Link className="hover:text-white" to="/aporrito">Πολιτική απορρήτου</Link>
        </div>
      </div>
    </footer>
  );
}

/** Σταθερή μπάρα στο κινητό: τα τρία πράγματα που θέλει ο επισκέπτης. */
function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-rule bg-white text-[13px] font-semibold sm:hidden">
      <a href={tel(BUSINESS.mobileIntl)} className="flex flex-col items-center gap-1 py-2.5 text-gold">
        <Phone size={20} /> Κλήση
      </a>
      {BUSINESS.viber || BUSINESS.whatsapp ? (
        <a
          href={BUSINESS.viber ? viberLink() : whatsappLink()}
          className="flex flex-col items-center gap-1 border-x border-rule py-2.5 text-ink"
        >
          <MessageCircle size={20} /> {BUSINESS.viber ? "Viber" : "WhatsApp"}
        </a>
      ) : (
        <a href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 border-x border-rule py-2.5">
          <MapPin size={20} /> Οδηγίες
        </a>
      )}
      <a href={BUSINESS.bookingUrl} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 py-2.5 text-ink">
        <CalendarDays size={20} /> Ραντεβού
      </a>
    </div>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">
        Μετάβαση στο περιεχόμενο
      </a>
      <PriceBar />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
