import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { PAYOUT } from "@/config";

// Διεθνείς τιμές από το δωρεάν gold-api.com (σε ευρώ ανά ουγγιά).
const TROY_OUNCE_G = 31.1034768;
const METALS = ["XAU", "XAG", "XPT", "XPD"] as const;
type Metal = (typeof METALS)[number];

export type Prices = {
  perGram: Partial<Record<Metal, number>>;
  updatedAt?: Date;
  status: "loading" | "ok" | "error";
};

const PricesContext = createContext<Prices>({ perGram: {}, status: "loading" });

async function fetchPrices(): Promise<Prices> {
  const results = await Promise.all(
    METALS.map(async (m) => {
      const r = await fetch(`https://api.gold-api.com/price/${m}/EUR`);
      if (!r.ok) throw new Error(m);
      const j = (await r.json()) as { price: number; updatedAt: string };
      return [m, j.price / TROY_OUNCE_G, j.updatedAt] as const;
    }),
  );
  const perGram: Prices["perGram"] = {};
  let latest = 0;
  for (const [m, g, at] of results) {
    perGram[m] = g;
    latest = Math.max(latest, Date.parse(at) || 0);
  }
  return { perGram, updatedAt: new Date(latest || Date.now()), status: "ok" };
}

export function PricesProvider({ children }: { children: ReactNode }) {
  const [prices, setPrices] = useState<Prices>({ perGram: {}, status: "loading" });

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetchPrices()
        .then((p) => alive && setPrices(p))
        .catch(() => alive && setPrices((prev) => (prev.status === "ok" ? prev : { ...prev, status: "error" })));
    load();
    const id = window.setInterval(load, 60_000);
    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, []);

  return <PricesContext.Provider value={prices}>{children}</PricesContext.Provider>;
}

export const usePrices = () => useContext(PricesContext);

// Καθαρότητες (χιλιοστά) — όπως τις γράφει η σφραγίδα στο κόσμημα.
export const GOLD_KARATS = [
  { k: "24K", fineness: 999, label: "Ράβδοι, επενδυτικός χρυσός" },
  { k: "22K", fineness: 916, label: "Λίρες, παλιά κοσμήματα" },
  { k: "18K", fineness: 750, label: "Κοσμήματα, ρολόγια" },
  { k: "14K", fineness: 585, label: "Τα πιο συνηθισμένα κοσμήματα" },
  { k: "9K", fineness: 375, label: "Ελαφριά κοσμήματα" },
] as const;

export const SILVER_GRADES = [
  { k: "999", fineness: 999, label: "Ράβδοι, νομίσματα" },
  { k: "925", fineness: 925, label: "Κοσμήματα, ασημικά" },
  { k: "800", fineness: 800, label: "Παλιά ασημικά, δίσκοι" },
] as const;

// Η αγγλική χρυσή λίρα περιέχει 7,3224 g καθαρού χρυσού.
export const SOVEREIGN_FINE_G = 7.3224;

export const payoutGold = (spotPerG: number, fineness: number, grams = 1) =>
  spotPerG * (fineness / 1000) * grams * PAYOUT.gold;
export const payoutSilver = (spotPerG: number, fineness: number, grams = 1) =>
  spotPerG * (fineness / 1000) * grams * PAYOUT.silver;
export const payoutSovereign = (spotPerG: number, count = 1) =>
  spotPerG * SOVEREIGN_FINE_G * count * PAYOUT.sovereign;

const eur = new Intl.NumberFormat("el-GR", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const eur0 = new Intl.NumberFormat("el-GR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
export const fmtEur = (n?: number) => (n == null || !isFinite(n) ? "—" : eur.format(n));
export const fmtEur0 = (n?: number) => (n == null || !isFinite(n) ? "—" : eur0.format(n));
export const fmtTime = (d?: Date) =>
  d ? d.toLocaleTimeString("el-GR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Europe/Athens" }) : "";
