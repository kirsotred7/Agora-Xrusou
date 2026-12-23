import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// Ο browser φορτώνει κώδικα μόνο από το δικό μας site. Αν προσθέσετε νέα
// εξωτερική υπηρεσία (π.χ. Google Analytics), πρέπει να μπει κι εδώ.
const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src https://api.gold-api.com",
  "frame-src https://maps.google.com https://www.google.com",
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityMeta = (): Plugin => ({
  name: "security-meta",
  apply: "build", // στην ανάπτυξη το Vite χρειάζεται inline scripts
  transformIndexHtml: {
    order: "post",
    handler: (html) =>
      html.replace(
        /<meta charset="UTF-8" \/>/i,
        (m) => `${m}\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`,
      ),
  },
});

export default defineConfig({
  server: { host: "localhost", port: 8080 },
  plugins: [react(), securityMeta()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
});
