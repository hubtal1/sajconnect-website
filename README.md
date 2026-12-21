# SAJ Connect: www.sajconnect.com

Public marketing website of SAJ Connect GmbH in German, English and Brazilian Portuguese.
Static site built with Astro 5 and Tailwind CSS 4, served by a Cloudflare Worker.

## Stack

- **Astro 5**, static output
- **Tailwind CSS 4** with design tokens in `src/styles/global.css`: blue `#001EC9` as the main
  colour, green `#117400` as the second brand colour, light and dark theme
- **React 19** only for the contact form and the editor under `/verwaltung/`
- **Cantarell** as the typeface, served from our own domain (no Google Fonts)
- **Markdown** content collections for blog posts and job listings
- **Cloudflare Workers** for hosting, plus a small Worker for `/api/*`

## Local development

Requires Node 20 or newer.

```bash
npm install
npm run dev          # http://localhost:4321
npm run check        # types and content schema, must report 0 errors
npm run build        # outputs dist/
npm run preview      # serves dist/ locally, without Cloudflare headers and without /api/
```

## Project structure

| Path | Content |
|---|---|
| `src/pages/[lang]/` | Pages, one file for all languages |
| `src/i18n/{de,en,pt-br}.json` | Texts of the fixed pages, same keys in every file |
| `src/content/blog/`, `src/content/jobs/` | Posts and jobs as `<name>.<locale>.md`, fields in `src/content/config.ts` |
| `src/components/`, `src/layouts/` | Building blocks and page frame |
| `src/components/admin/` | Editor under `/verwaltung/` |
| `src/config/` | Company data and people named on the site |
| `src/figures/` | Figures for posts, inserted with `[[grafik:name]]` |
| `src/lib/` | Titles, structured data, posts, cookie consent |
| `src/styles/global.css` | Colours, typeface, shared styles |
| `integrations/` | Build steps: security headers, sitemap dates, redirects |
| `public/_headers`, `public/_redirects` | Headers and redirects for Cloudflare |
| `worker/index.js`, `wrangler.jsonc` | Worker and its configuration |
| `scripts/pruefen/` | Checks for build, preview and live site |
| `BILDQUELLEN.md` | Sources of the photos |

### Pages

All paths below exist under `/de/`, `/en/` and `/pt-br/`; `/` redirects to `/de/`. Single blog posts
may be missing in a language.

| Area | Paths |
|---|---|
| Home | `/` |
| Topics | `private-5g`, `automotive`, `frmcs`, `kritis`, `iot`, `esim`, `ntn`, `6g`, `connectivity-platform` |
| Company | `about`, `capabilities`, `germany-us`, `careers`, `contact` |
| Blog | `blog`, `blog/<name>` |
| Legal | `imprint`, `privacy`, `do-not-sell` |

## Editing content

- **In the browser:** `/verwaltung/` edits blog posts and job listings. It sits behind a Cloudflare
  Access login, and saving also needs a GitHub token. Every save is a commit on `main` and goes
  live. Guide (German): [docs/CMS-GUIDE.md](docs/CMS-GUIDE.md)
- **In the files:** see the table above. Change texts in all three languages.

## Deployment

Every push to `main` goes live after about 2 minutes, documentation included. Other branches get a
preview: Cloudflare builds them and shows the address on the GitHub commit under "Workers Builds" as
"Preview URL". Previews are always `noindex`.

Check a preview or the live site against a build of the same commit:

```bash
npm run build
node scripts/pruefen/alles.mjs <address>
```

Details and requirements (German): [scripts/pruefen/README.md](scripts/pruefen/README.md)

To undo a faulty release, roll back to the previous version in Cloudflare (Worker → Deployments).

GitHub Actions also runs `npm run check` and `npm run build` on `main` and on pull requests.

## Worker

| Address | Purpose |
|---|---|
| `POST /api/contact` | Validates the contact form and sends it by email through Microsoft Graph |
| `/api/geo` | Returns the visitor's country for the cookie consent rules |

The contact form needs three secrets, stored in Cloudflare and never in this repository:
`AZURE_TENANT_ID`, `AZURE_CLIENT_ID` and `AZURE_CLIENT_SECRET`. Sender and recipient are set in
`wrangler.jsonc`.

## Good to know

- New scripts placed directly in the HTML need a rebuild, otherwise the content security policy
  blocks them.
- In `public/_redirects`, fixed rules come before rules with `*` or `:name`; Cloudflare allows at
  most 100 of the latter.
- No analytics or marketing scripts are loaded from the code as long as `GA_MEASUREMENT_ID` in
  `src/lib/consent.ts` is empty.

## License

Proprietary, © SAJ Connect. All rights reserved.
