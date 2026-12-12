# Frederic Idowu — Portfolio

A responsive editorial portfolio with source-grounded project records and a locally bundled image gallery. It uses semantic HTML, CSS, and vanilla JavaScript; Vite provides local development and production builds.

## Run locally

```sh
npm ci
npm run dev
```

Vite binds to `0.0.0.0` for live previews. Build the static site with `npm run build`; output is written to `dist/`. Preview a production build with `npm run preview`.

## Project structure

- `index.html` — page structure, metadata, navigation, About, and Contact.
- `styles.css` — responsive editorial layout, type hierarchy, and restrained interaction states.
- `main.js` — project filters, local design-gallery filters, accessible case dialog, mobile navigation, and email copy action.
- `content/projects.js` — project records, categories, case-study facts, and text-only source/credit notes.
- `content/gallery.js` — design-gallery categories and the image/alt-text records. Edit category labels or item captions here.
- `content/STEP-2-COPY.md` — content and attribution guardrails for future edits.
- `content/SOURCE-ART-REVIEW.md` — image provenance and authorship notes.
- `public/assets/gallery/` — 149 optimized WebP images stored locally and grouped by source design type.
- `public/assets/archive/` — the credited *Disruptor’s Framework* publication cover and legacy review files.
- `public/assets/fonts/` — local font files and licenses.
- `public/Frederic-Idowu-Resume.pdf` — downloadable résumé.

## Content and attribution

The *Disruptor’s Framework* cover and book layout have a documented credit in the supplied publication. The other named projects are presented with source-described context and explicit role/date qualifications where records need confirmation. Process notes, personal takeaways, and design-attributed metrics are not invented where the supplied sources do not provide them. Gallery samples remain separate from project records wherever individual credit or context is not established. Gallery images load from local site assets; there are no external image links.

Before public launch, confirm the remaining project dates, individual deliverables, source-image permissions, and résumé/profile details noted in `content/STEP-2-COPY.md`.
