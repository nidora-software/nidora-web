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

## Legal pages for Emerge

`/emerge/privacy` and `/emerge/terms` are client-side routes (react-router)
rendering `src/pages/legal/PrivacyPage.tsx` and `TermsPage.tsx`, the privacy
policy and terms of use the Emerge game (formerly War of Elements) and its store
listings link to. The game's pages used to live under `/woe`; `/woe/*` redirects
client-side to the same path under `/emerge` so older links keep working. Any
other unknown path redirects to the home page.

Direct requests to a route need the host to serve `index.html` for paths that
are not files (the usual single-page-app fallback). The S3 + CloudFront host has
no static redirect file (no `_redirects` equivalent), so the `/woe` redirect runs
in the browser only; a CloudFront Function would be the place for a server-side
301 if one is ever wanted.

When the text changes, update the effective date in the page's `meta` line.

## Contact form

The contact form sends nothing itself: submitting it opens the visitor's mail
app through a `mailto:` link to `eren@nidora.dev` with the subject and a body
carrying the message, name and address (`contactMailto` in
`src/components/ContactSection.tsx`). The address is also shown under the form
for visitors without a configured mail app. No backend, captcha or database is
involved. Firebase stays for Google Analytics only (`src/firebase.ts`, started
after the first render and skipped in dev builds).

The earlier form wrote to a Firestore collection the Trigger Email extension
watched. That database is still open to anyone holding the old public config,
so close it once: `firebase deploy --only firestore:rules` with the deny-all
`firestore.rules` here (or paste it in the Firebase console), and uninstall the
Trigger Email extension. Anonymous sign-in can be disabled in Authentication.

## app-ads.txt

`public/app-ads.txt` authorises AdMob to sell ads for the Emerge apps,
which name nidora.dev as their developer site in both stores. AdMob checks it
at `https://nidora.dev/app-ads.txt`; add a line per network if ad mediation
partners are added later.
