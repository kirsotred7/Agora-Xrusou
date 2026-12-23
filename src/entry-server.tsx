// Φτιάχνει το έτοιμο HTML κάθε σελίδας στο build (βλ. scripts/prerender.mjs),
// ώστε η Google και τα εργαλεία AI να διαβάζουν τα κείμενα χωρίς JavaScript.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { ITEMS } from "@/data/items";
import { faqLd } from "@/data/faq";
import { takeSeo } from "@/lib/seo";

export const routes = [
  "/",
  "/times",
  "/pos-metrame",
  "/syxnes-erotiseis",
  "/epikoinonia",
  "/aporrito",
  ...ITEMS.map((i) => `/agorazoume/${i.slug}`),
];

export function render(path: string) {
  const html = renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );
  return { html, seo: takeSeo(), ld: path === "/syxnes-erotiseis" ? faqLd() : undefined };
}
