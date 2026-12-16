# Frédéric Idowu — Design Portfolio

A responsive, multi-page design portfolio built with semantic HTML, local CSS and vanilla JavaScript. The visual direction follows the supplied reference: near-black surfaces, bright yellow accents, a bold portrait-led home page, fishbone experience timeline, flagship case-study pages and a filterable design archive.

## Run locally

```sh
npm ci
npm run dev
```

Vite binds to `0.0.0.0` for live previews. Build the static site with `npm run build`; output is written to `dist/`. Preview a production build with `npm run preview`.

## Pages

- `/` — home, designer introduction, fishbone career timeline, flagship projects and archive preview.
- `/projects/afritalent.html` — Afri’Talent Bootcamp case study.
- `/projects/reimagining-hope.html` — Reimagining Hope Residency case study.
- `/projects/moov.html` — Moov brand identity case study.
- `/works.html` — filterable gallery and image lightbox for the supplied design archive.
- `/about.html` — profile and professional experience.
- `/contact.html` — email, LinkedIn and résumé links.
- `/portfolio-a.html` and `/portfolio-b.html` — preserved source portfolio PDFs.

## Project structure

- `index.html`, `works.html`, `about.html`, `contact.html` — primary page markup.
- `projects/` — three standalone case-study pages.
- `site.css` — new dark/yellow portfolio design system.
- `main.js` — project tiles, gallery filtering/lightbox, responsive menu and shared interactions.
- `content/projects.js` — source-grounded project summaries.
- `content/gallery.js` — supplied gallery image records and categories.
- `public/assets/gallery/` — 30 locally hosted WebP design samples.
- `public/assets/frederic-portrait-reference.webp` — portrait crop from the supplied interface reference; replace with an original portrait before public launch.
- `public/assets/fonts/` — local fonts and license files.
- `public/assets/portfolios/` — preserved Portfolio A and Portfolio B PDFs and previews.
- `public/Frederic-Idowu-Resume.pdf` — résumé download.

## Content and attribution

Personal profile and career details were refreshed from `https://fredericidowu.vercel.app/about.html` and its selected-work page. Case-study summaries use the roles, dates and scope described by that profile and supplied portfolio notes. Original project artwork was not matched to the local archive, so the case-study covers are typographic markers—not representations of final campaign deliverables. Archive images remain locally hosted and visibly separated from named projects where individual attribution or context is not confirmed.

The supplied profile lists Reimagining Hope Residency in 2024; earlier local notes describe related programme material in 2025. Confirm that date and individual asset credits against the original project records before launch. The archive permissions and creator credits should also be confirmed. The hero portrait is cropped from the provided UI reference as a temporary visual; replace it with the designer’s original portrait when available.
