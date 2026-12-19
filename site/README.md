# CAD Masters — static site (Astro 5 + Tailwind 4)

Modern rebuild of www.cadmasters.org. Content is extracted from the legacy crawl
(`../local` mirror + `../manifest.json`) into structured JSON, rendered by Astro.

## Structure

- `src/data/*.json` — extracted content (courses, categories, page bodies, redirects).
  Regenerate with `/home/z/my-project/scripts/extract.py`, then `npm run build`.
- `src/pages/` — one route per live URL. Course/category routes are generated from data.
- `src/components/` — Header/Footer/Hero/Batches/etc. Vanilla JS islands only
  (carousel, search/filter, lightbox, counters) — no framework runtime.
- `public/vercel.json` — deployed at the root of the served directory: clean URLs,
  301 redirects (21 numeric→slug course twins, 4 legacy paths, ?page= pagination),
  security headers, asset caching. `./vercel.json` (repo copy) is for a future
  "Root Directory = site/" switch.
- Images and fonts are referenced at `/assets/media/…` and `/assets/fonts/…` —
  the files already live in `../local/assets/` and are kept in the deployed output.

## How it deploys

The Vercel project (`cadmasters.org-local`) serves the repo's `local/` directory as
static output. `local/` contains this site's build (`site/dist` + `assets/` + `vercel.json`).
To update the live site: edit → build → run `scripts/deploy_local.sh` (in the sandbox) →
commit → push. No Vercel settings need to change.

## Known TODOs (post-merge)

- **Contact & newsletter forms** — static mailto/WhatsApp fallbacks; swap for a
  serverless form handler when email delivery matters.
- **Careers apply** — links to the live Laravel portal (https://www.cadmasters.org/careers).
  At DNS cutover, /careers must keep resolving to Laravel (split DNS or path exception).
- **Login/Register** — buttons point at the live Laravel app; same cutover note.
- **Analytics** — not installed yet.
- **Image optimization** — award PNGs are heavy; convert to WebP/AVIF variants in a
  follow-up (references would need swapping to the new filenames).
- **/about/event** — placeholder shell (source page was an empty shell on the live site).

## Local development

```bash
npm install
npm run build     # static output in dist/
npm run preview   # serve dist/
```
