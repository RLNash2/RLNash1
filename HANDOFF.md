# Handoff

How the site is built and what to know before changing it. Written so another developer, or an AI assistant, can pick it up.

## How it fits together

| Piece | Where | Notes |
|---|---|---|
| Live site | https://www.rlnash.com | Netlify builds it from the `live` branch |
| Preview | https://main--rlnash.netlify.app | Netlify builds it from `main`. Search engines are blocked |
| Editing | app.pagescms.org | Saves go to `main`, so they show on the preview only |
| Publishing | `.github/workflows/publish.yml` | By hand only. Copies `main` to `live` |
| Form | Netlify Forms, `consultation-request` | Submissions are emailed to Robert |

## What's in the repo

| Piece | Where | Notes |
|---|---|---|
| Plumbing | `content/lib.mjs`, `content/vite-plugin.mjs`, `vite.config.ts`, `netlify.toml`, `scripts/` | YAML content with a default for every field, prerendered flat files, no trailing slashes, Netlify Image CDN, noindex anywhere but the real domain |
| Content | `content/settings/site.yml`, `content/team/`, `content/services/`, `content/pages/` | Every word, fact and photo path |
| 13 pages | `src/routes/`, `src/pages/` | Addresses are the old site's without ".php" |
| Design | `src/styles.css`, `docs/design-direction.md` | Tokens from the logo file |
| Consultation form | `src/components/ConsultationForm.tsx`, `public/__forms.html` | 2 steps, 7 questions |
| Redirects | `docs/redirects.csv`, written by `scripts/postbuild.mjs` | 16 old addresses, each straight to its new page |
| SEO | `src/lib/seo.ts`, `scripts/postbuild.mjs` | One schema graph per page, sitemap, robots.txt, llms.txt |
| Share images | `scripts/share-images.mjs` | One per page, drawn at build time |
| Checks | `scripts/check.mjs`, `scripts/links.mjs` | Copy rules and the compliance word list, then links, headings and schema |
| Owner editing | `.pages.yml`, `docs/pages-cms-guide.md` | 11 screens. Every content field has a screen |
| Compliance | `docs/compliance.md` | How a change reaches the live site |
| Tracking | `src/lib/track.ts`, `src/routes/__root.tsx`, `docs/tracking/README.md` | Built in but off. Nothing loads until a container ID is set |

## Choices that shape the code

- Publishing is by hand, after Cambridge approves. A schedule would publish edits nobody has reviewed, so there isn't one.
- The home page leads with the 2 advisors instead of stock photos. Portraits show in black and white so the 2 photos match.
- The logo is the vector mark plus the firm's name set in the heading typeface.
- The form's questions are fixed in code. The only answer sent to analytics is the office chosen.
- No advertising tags, and advertising storage is always denied.
- Schema type is `FinancialService`, with a node per office and a `Person` per advisor.
- Share images are text cards made from each page's own words, so there is nothing to keep in step by hand.
- robots.txt names 11 AI crawlers and allows them, like every other crawler.

## Gotchas

- **`main` and `live` have to stay in line.** The publish job only moves `live` forward. If `main` is merged into `live` with a pull request, or a save is made on `live`, `live` gets commits that `main` doesn't have and the next publish fails. To fix it, merge `live` into `main` with a merge commit, then publish. Never delete `live`.
- Pages CMS's branch menu lists every branch, `live` included. A save made on `live` goes straight to the live site. Edit on `main` only.
- Pages CMS's Save button stays grey until something on the screen changes.
- A Pages CMS save rewrites the whole file in its own layout, so GitHub can show many changed lines for a one-word edit. Judge a save by the preview page, not the line count.
- `.pages.yml` sets `commit.identity: user`, so every save carries the editor's own name and email. Without it, collaborators' saves show the Pages CMS app.
- The Publish button in Pages CMS runs `publish.yml` from `main` with a JSON `payload`. The job stops before touching `live` unless the Cambridge box is ticked. Run from GitHub's Actions tab, the payload is empty and that check is skipped.
- The 3 service pages and the bio pages each need a route file whose name matches the content file. A content file without a route file builds no page.
- `content/settings/site.yml` office keys (`indianapolis`, `venice`) are used by the form and by tracking. The copy check fails if they change.
- A YAML value that ends with a colon has to be quoted.
- The share image script reads the page's first H1. A page with no H1 gets its title instead.
- `dist/client/pages.json` is written by the sitemap plugin. It only lists page addresses.
- A section with a heading and no copy shows as a single full-width line.
- Netlify skips a build on `main` when only notes changed (`netlify.toml`). It shows as "Canceled", which is expected. `live` always builds.
