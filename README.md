# Bharath Kumar Guttha's portfolio

A React and Vite portfolio for a full-stack engineer with a front-end focus.

## Develop locally

Use Node.js 24, Node.js 22.12+ in the 22.x series, or Node.js 20.19+ in the 20.x series.

```sh
npm ci
npm run dev
```

Run `npm run build` to create the static production site in `dist/` and `npm run preview` to preview that build.

Run `npm test` to execute the Jest and React Testing Library suite.

The home page lives in `src/pages/HomePage.jsx`, with its sections and shared controls in `src/components/`. Project, experience, skills, and contact copy live in `src/content.js`.

The downloadable resume is a PDF in `public/`. The site follows the browser's color preference until a visitor chooses a theme.
