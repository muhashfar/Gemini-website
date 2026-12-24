# Dikshant — 2D Animator & Motion Designer Portfolio

Vibrant indie 2D animator portfolio built with semantic **HTML, CSS, Vanilla JS**, custom illustrations, interactive modals, and **Jekyll / GitHub Pages** metadata.

## Structure
- `index.html` — Semantic HTML5 portfolio markup, SVG illustrations/doodles, and interactive modals (Showreel, Project Case Studies, All Projects Filter Gallery, About, Sketchbook Blog, Contact).
- `src/index.css` — Full styling, brush typography, keyframe animations, responsive layout, and reduced-motion accessibility.
- `src/portfolio.ts` — Vanilla DOM interaction engine (interactive storyboard Showreel player with optional Web Audio beat, ink-vs-color case-study toggle, skill strip, parallax hero motion, toast feedback).
- `_config.yml`, `_data/projects.yml`, `_data/skills.yml` — Jekyll configuration and structured portfolio data ready for Jekyll / GitHub Pages.
- `.github/workflows/pages.yml` — Automated GitHub Pages build & deploy workflow on push to `main`.

## Local Preview
```bash
npm install
npm run dev
```

## Deploy to GitHub Pages
Push this repository to GitHub (using the inline GitHub action button or `git push`), then enable **Settings → Pages → Source: GitHub Actions**.
