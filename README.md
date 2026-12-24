# Frédéric Idowu — Design Portfolio

A responsive, multi-page design portfolio built with semantic HTML, local CSS and vanilla JavaScript. The visual direction uses near-black surfaces, bright yellow accents, a portrait-led home page, a fishbone experience timeline, flagship case studies and a filterable design archive.

## Run locally

```sh
npm ci
npm run dev
```

Vite binds to `0.0.0.0` for live previews. Build the static site with `npm run build`; output is written to `dist/`. Preview a production build with `npm run preview`.

## Pages

- `/` — home, designer introduction, career timeline, flagship projects and archive preview.
- `/projects/afritalent.html` — Afri’Talent Bootcamp case study.
- `/projects/reimagining-hope.html` — Reimagining Hope Residency case study.
- `/projects/moov.html` — Moov brand identity case study and 53-page presentation gallery. Original slide 03, the professional experience page, is omitted.
- `/projects/heritage-digital-age.html` — British Council Africa Cultural Heritage in the Digital Age Symposium, West African Edition.
- `/works.html` — filterable gallery and image lightbox for the design archive.
- `/about.html` — designer profile and professional experience.
- `/contact.html` — phone and email contact links and LinkedIn.
- `/portfolio-a.html` and `/portfolio-b.html` — preserved portfolio PDFs.

## Project structure

- `index.html`, `works.html`, `about.html`, `contact.html` — primary page markup.
- `projects/` — four standalone case-study pages.
- `site.css` — shared dark/yellow portfolio design system and responsive layouts.
- `main.js` — project cards, gallery filtering/lightbox, responsive menu and shared interactions.
- `content/projects.js` — flagship project-card content.
- `content/gallery.js` — design archive records and categories.
- `public/assets/gallery/` — locally hosted WebP design samples.
- `public/assets/projects/heritage-digital-age/` — 35 optimized WebP visuals representing all pages from the two supplied British Council PDFs, including passes, individual profiles, lineups, banners, partner marks and merchandise.
- `public/assets/projects/reimagining-hope/` — 16 optimized WebP visuals: four supplied 2025 campaign posters and all distinct venue, gathering, publication and identity-application visuals from the Reimagining Hope project board.
- `public/assets/trusted-brands/` — user-provided partner logo assets used in the looping homepage trust strip.
- `public/assets/frederic-idowu-portrait.webp` — the user-provided portrait, optimized as WebP and used on the homepage and About page.
- `public/assets/fonts/` — local fonts and license files.
- `public/assets/portfolios/` — preserved Portfolio A and Portfolio B PDFs and previews.
- `public/Frederic-Idowu-Resume.pdf` — retained résumé PDF asset, no longer linked from the site.

## Content and attribution

Case studies use available project records, portfolio details and linked organization or programme pages. The British Council case study represents all 35 pages from the two supplied symposium PDFs, including the individual speaker and performer cards and the alternate banner artwork. Its flyer provides the Lagos edition’s date, time and venue. A UK/Kenya Season 2025 banner in the second PDF is shown as related supplied artwork, not attributed to the Lagos event. Online research links the British Council’s official Culture Grows and Heritage in the Digital Age pages with The Lagos Review’s report on the Lagos event; keep the West African edition distinct from the July 2025 Nairobi symposium.

The Reimagining Hope case study uses April 2025 as the owner-supplied design-engagement date; earlier portfolio notes listed 2024, while the public programme materials document milestones across 2025. Pulse and The Guardian reported a four-week launch plan; the supplied portfolio publication and May post-event coverage describe six weeks, so the case study leaves duration unresolved and attributes participant and artwork figures to the launch announcement. Its posters keep the invitation-only Open Studio distinct from the scheduled Public Viewing. Confirm the historical client name and original logo, image reuse permissions and individual photography credits before public launch. The homepage and About page now use the designer’s user-provided portrait, optimized locally as WebP.
