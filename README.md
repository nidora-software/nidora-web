# nidora-web

Nidora static website in React, built with [Vite](https://vite.dev/).

## Requirements

- Node.js `^20.19.0 || >=22.12.0` — enforced by the `engines` field in [package.json](package.json); CI runs Node 22
- npm

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app. Changes are applied instantly via hot module replacement.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` (or `npm start`) | Start the Vite dev server on port 3000 with HMR. |
| `npm run build` | Production build into `build/` (minified, hashed filenames). |
| `npm run preview` | Serve the contents of `build/` locally to verify a production build. |
| `npm run type-check` | Type-check the app and tooling configs with `tsc --build`. |
| `npm run lint` | Lint with ESLint (flat config, typescript-eslint + react-hooks). |

## Project Structure

- [index.html](index.html) — Vite entry HTML (SEO/OG tags, structured data, theme bootstrap script)
- [src/index.tsx](src/index.tsx) — React entry point
- [src/components/](src/components/) — page sections and shared components
- [src/i18n/](src/i18n/) — `en` / `tr` translations and language context
- [src/styles/](src/styles/) — global stylesheet
- [src/assets/](src/assets/) — images imported from code (hashed at build time)
- [public/](public/) — files copied verbatim to the site root (`favicon.ico`, `manifest.json`, `robots.txt`, `sitemap.xml`, `logo.png`, `videos/bg.mp4`)

## Configuration

Build and test configuration lives in [vite.config.ts](vite.config.ts). Static assets that must keep a stable URL belong in `public/` and are referenced with an absolute path (e.g. `/logo.png`); anything imported from `src/` is fingerprinted by the bundler.

## Deployment

Pushing to `main` runs [.github/workflows/workflow.yml](.github/workflows/workflow.yml), which type-checks, lints, builds, and deploys `build/` to S3 with a CloudFront invalidation.

## Legal pages for Element Wars

`public/woe/privacy/index.html` and `public/woe/terms/index.html` are the
privacy policy and terms of use the Element Wars game and its store listings
link to, at `https://nidora.dev/woe/privacy` and `https://nidora.dev/woe/terms`.
They are static pages (shared `public/woe/style.css`), deployed with the site.

The bucket is a plain S3 origin, so those clean paths need the CloudFront
Function in `cloudfront/url-rewrite.js` attached to the distribution's viewer
request (one-time console step described in the file). Until it is attached,
the pages are reachable at `/woe/privacy/index.html` and `/woe/terms/index.html`.

When the text changes, update the effective date in the page header.
