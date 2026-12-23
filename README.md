# Αγορά Χρυσού Χαλανδρίου: website

Vite + React + TypeScript + Tailwind (the same stack Lovable uses).

## Run it locally
```
npm install
npm run dev      # http://localhost:8080
npm run build    # production build in dist/
```

## What to edit
- `src/config.ts`: phones, email, address, hours, booking link, licence/ΑΦΜ, and the **payout percentages** (`PAYOUT`).
- `src/data/items.ts`: the "Αγοράζουμε" pages (one page per item).
- `src/data/faq.ts`: questions and answers.
- `src/components/Sections.tsx`: `REVIEWS`, the Google reviews shown on the home page.
- `public/sitemap.xml` and `routes` in `src/entry-server.tsx`: update both if you add pages (item pages are added to `routes` automatically).
- `vite.config.ts` (`CSP`): allow any new external service here, or the browser will block it.

Live metal prices come from the free https://gold-api.com (no key needed) and refresh every 60 seconds.

## Pages
`/`, `/times`, `/agorazoume/:slug`, `/pos-metrame`, `/syxnes-erotiseis`, `/epikoinonia`, `/aporrito`
