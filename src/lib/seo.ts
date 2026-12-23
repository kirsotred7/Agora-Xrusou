import { useEffect } from "react";
import { BUSINESS } from "@/config";

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector(selector) as HTMLElement | null;
  if (!el) {
    el = document.createElement(selector.startsWith("link") ? "link" : "meta");
    const m = selector.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

type Seo = { title: string; description: string; url: string };
let ssrSeo: Seo | undefined;

/** Μόνο στο build: τα στοιχεία της σελίδας που μόλις αποδόθηκε. */
export const takeSeo = () => {
  const s = ssrSeo;
  ssrSeo = undefined;
  return s;
};

/** Τίτλος, περιγραφή και canonical για κάθε σελίδα. */
export function useSeo(title: string, description: string, path: string) {
  if (import.meta.env.SSR) ssrSeo = { title, description, url: `${BUSINESS.domain}${path}` };
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    const url = `${BUSINESS.domain}${path}`;
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('link[rel="canonical"]', "href", url);
  }, [title, description, path]);
}
