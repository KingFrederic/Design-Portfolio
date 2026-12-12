# Frederic Idowu — Portfolio

A responsive, single-page editorial portfolio built around the “Cinematic Journey” direction. Vanilla HTML, CSS and JavaScript; Vite is used for local development and production builds.

## Run locally

```sh
npm install
npm run dev
```

Vite binds to `0.0.0.0` for local previews. Build the static site with `npm run build`; output is written to `dist/`. Preview the build with `npm run preview`.

## Project structure

- `index.html` — accessible page structure, metadata and navigation.
- `styles.css` — responsive layouts, bespoke typographic story studies and motion.
- `main.js` — case-study content, history-aware dialogs, discipline filters, mobile menu, and micro-interactions.
- `content/STEP-2-COPY.md` — recruiter-facing portfolio copy and source/credit caveats.
- `public/assets/fonts/` — locally served font files and their licenses.
- `public/Frederic-Idowu-Resume.pdf` — generated one-page résumé.
- `scripts/make_resume.py` — reproducible standard-library PDF generator.

## Source & attribution notes

The supplied sources contain conflicting dates and roles for some projects, image files that could not be reviewed in this environment, and books/design samples with explicit credits to other people. The site uses original typographic story studies in place of unreviewed archive artwork; those studies are clearly labeled and are not represented as delivered work. Project case-study copy distinguishes documented role claims from program outcomes and does not present the latter as design KPIs. See `content/STEP-2-COPY.md` for the details and remaining checks.

Before publishing to a permanent domain, reconcile role/date and individual-contribution questions against the original archive and replace the story studies with reviewed, cleared project images. The résumé deliberately excludes disputed education and language claims.
