# portfoliopage

Kevin Nguyen's portfolio: https://kev129.github.io/portfoliopage/

Built with React, TypeScript, Vite and Tailwind CSS. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173/portfoliopage/
npm run build    # type-check + production build into dist/
```

## Editing content

All content lives in `src/data/`, so most updates don't touch components:

- `profile.ts`: name, title, about text, links
- `projects.ts`: one entry per project card (images go in `public/images/`)
- `cv.ts`: the on-page CV. Replace the PDF in `public/` when it changes, under a new filename (e.g. `kevin-nguyen-cv-2027.pdf`) so browsers don't show a cached copy, and update `cvPdf` in `profile.ts`.
