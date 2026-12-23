// Μετά το build γράφει μια έτοιμη σελίδα HTML για κάθε διαδρομή, με δικό της
// τίτλο, περιγραφή, διεύθυνση και κείμενο.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const ssrDir = "node_modules/.ssr";
const { render, routes } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);
const template = readFileSync("dist/index.html", "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const swap = (html, re, value) => {
  if (!re.test(html)) throw new Error(`Δεν βρέθηκε στο index.html: ${re}`);
  return html.replace(re, () => value);
};
const write = (file, html) => {
  mkdirSync(dirname(join("dist", file)), { recursive: true });
  writeFileSync(join("dist", file), html);
};

const page = ({ html, seo, ld }) => {
  let out = swap(template, /<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`);
  out = swap(out, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${esc(seo.description)}" />`);
  out = swap(out, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${seo.url}" />`);
  out = swap(out, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(seo.title)}" />`);
  out = swap(out, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(seo.description)}" />`);
  out = swap(out, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${seo.url}" />`);
  if (ld) {
    const json = JSON.stringify(ld).replace(/</g, "\\u003c");
    out = swap(out, /<\/head>/, `<script type="application/ld+json" id="faq-ld">${json}</script>\n  </head>`);
  }
  return swap(out, /<div id="root"><\/div>/, `<div id="root">${html}</div>`);
};

for (const r of routes) {
  const res = render(r);
  if (!res.seo || !res.html.includes("<h1")) throw new Error(`Η σελίδα ${r} βγήκε κενή`);
  const html = page(res);
  // /times.html ανοίγει ως /times χωρίς ανακατεύθυνση. Το /times/index.html
  // μένει για όποιον έχει αποθηκεύσει τη διεύθυνση με κάθετο στο τέλος.
  if (r !== "/") write(`${r.slice(1)}.html`, html);
  write(join(r.slice(1), "index.html"), html);
}

// Άγνωστες διευθύνσεις: κενό πλαίσιο, η εφαρμογή δείχνει το σωστό μήνυμα.
write(
  "404.html",
  swap(swap(template, /<link rel="canonical"[^>]*>\s*/, ""), /<title>[^<]*<\/title>/, "<title>Η σελίδα δεν υπάρχει | Αγορά Χρυσού Χαλάνδρι</title>"),
);
rmSync(ssrDir, { recursive: true, force: true });
console.log(`Έτοιμες ${routes.length} σελίδες + 404.html`);
