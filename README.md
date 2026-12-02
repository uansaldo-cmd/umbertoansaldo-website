# Umberto Ansaldo — academic website

Static site source for umbertoansaldo.com. Content for the public site is stored in `content/site.json` and `content/publications.json`.

## Publishing with Cloudflare Pages

Connect this repository to a **new** Cloudflare Pages project (the existing Direct Upload project cannot be converted to Git-based deployment). Build command: `npm run build`; output directory: `dist`; root directory: repository root. Test the new `*.pages.dev` address before switching your custom domain from the previous project.

## Editing

`.pages.yml` configures Pages CMS for website text. Editing `content/site.json` and saving changes to `main` triggers automatic build and deployment after the new Git-connected Cloudflare Pages project is set up. For publication changes, edit `content/publications.json`; CMS collection configuration for publications may be added later.

## Privacy and sources

This repository does **not** include the internal publication audit or provisional unverified references. It does contain public CVs, photos, contact address and curated publication metadata. Review before uploading to a public GitHub repository.

## Local build

Run `npm run build` with Node.js installed. The generated website will be in `dist/`.
