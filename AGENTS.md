# Nash & Associates site: rules for anyone (or any AI) working in this repo

rlnash.com for Nash & Associates, a 2-advisor financial advisory firm (Robert Nash and Matthew S. Trefethen, CRPS) with offices in the Indianapolis area (Carmel, IN) and Venice, FL. Securities and advisory services are offered through Cambridge, so **every word on this site is regulated advertising**.

Read `HANDOFF.md` and `README.md` before changing anything.

## 1. The compliance rule comes first

1. Nothing reaches the real site until Cambridge has approved it in writing. Work lands on `main` (the preview). The real site is the `live` branch, and only the "Publish the site" action writes to it, by hand, after approval. There is no publish schedule and there must never be one. Details: `docs/compliance.md`.
2. Never reword the footer disclosures, the regulatory links or the privacy policy in code or in content. They are shown exactly as stored in `content/settings/site.yml` and `content/pages/privacy-policy.yml`. A change to them is the firm's call and goes through Cambridge.
3. Never write, anywhere on the site: guarantee, risk-free, assured, number one, "only advisor who". Read every use of: safe, always, never, best, top, highest, lowest. `npm run check` enforces this list (`scripts/check.mjs`).
4. No performance language: no rates of return, no "outperform", no comparisons with other advisors, no promises about outcomes.
5. No testimonials, reviews, star ratings or client quotes. Proof on this site is credentials, years of experience and the 2 bios.
6. Never invent a fact about the firm, an advisor, a service, a fee or a credential. A fact comes from the firm or it doesn't go on the site. Say where it came from in the pull request, without quoting private emails.
7. Drafted copy isn't final until Robert or Matthew has read it. Then it goes to Cambridge.
8. The consultation form never asks for an account number, a Social Security number or a document, and tells people not to send them.
9. No personal details go to analytics: no names, emails, phone numbers, asset ranges, goals or messages. The only form answer sent to analytics is the office chosen (`src/lib/track.ts`).
10. No advertising tags (Google Ads, Meta, LinkedIn). Adding one changes the privacy page and needs a compliance review first.

## 2. Positioning

- The line the site hangs on, in the firm's own words: "our focus is quality over quantity. We only advise a select number of families."
- The 100 Club: Robert's own service is limited to 100 families. Never apply the 100 to the firm or to Matthew.
- Keep "Since 1987" exactly where it already appears. Don't add a founding year for the firm anywhere else, schema included.
- Search titles, descriptions and the headings written for search say **Indianapolis** and **Venice, Florida**. On the page the office is **Carmel, Indiana**: its label, the address, body copy, the form and the schema.
- The one action: request a free consultation. One red button per screen, always to `/contact#consultation`.

## 3. Voice and copy rules

- Plain, specific, calm. Short sentences. Sentence case for headlines, with no period.
- No em or en dashes, no curly quotes, no exclamation marks, no emoji.
- Keep the firm's existing wording wherever it exists. A reworded sentence is a new sentence for compliance to read.
- Search titles are 40 to 65 characters and descriptions 150 to 160 (the check fails outside 110 to 165). Every page has its own.
- Headings carry meaning. No decorative labels above headings and no all-caps labels.

## 4. Design system

Tokens live in `src/styles.css` and nowhere else. The full rationale and contrast table are in `docs/design-direction.md`.

| Token | Hex | Use |
|---|---|---|
| Navy | `#0F2742` | Headings, the closing band |
| Blue (logo) | `#4081CB` | Shapes and rules only. Fails contrast as text on white |
| Blue Deep | `#1F5AA0` | Links, focus rings, outlines |
| Red (logo) | `#D91433` | The consultation button and the red end of the bar. Nothing else |
| Sky (logo) | `#9CC2EA` | Small text on navy |
| Ink / Slate | `#17202B` / `#4A5868` | Body text / secondary text |
| Mist / Line | `#EFF4FA` / `#D3DDE8` | Tinted bands / rules |

- Type: Source Serif 4 for headings, Public Sans for everything else. Both self-hosted.
- The signature: one short two-color bar (blue, then red), from the bull and bear logo. It sits above each page's H1 and across the top of the closing band. Don't add a second device.
- Layout: left-aligned. Heading on the left, copy on the right, sections separated by rules. No cards with shadows, no gradients, no scroll animations.
- Portraits show in black and white, 4 by 5.
- The logo is the mark (`public/images/brand/mark.svg`, from the firm's vector file) plus the name set in the heading typeface (`src/components/Brand.tsx`).

## 5. Technical rules

- **Content is the source of truth.** Every fact, word and photo path lives in `/content` as YAML, so Rob and Matt can edit it in Pages CMS. Page code holds layout only.
- A new editable field needs 3 things: the YAML, a default in `content/lib.mjs` and an entry in `.pages.yml`.
- Pages CMS rewrites a whole file on save and drops empty fields. Keep comments and hand formatting out of content files, and never let a missing key break the build.
- Quote any YAML value that contains ": " or ends with a colon.
- Every route is static and prerendered. No trailing slashes anywhere.
- A new page needs: a content file, a route file in `src/routes`, a line in `docs/redirects.csv` if an old address should point to it, and an entry in the menu (`src/components/Header.tsx`).
- The web addresses are the old site's without ".php". Don't rename a page without adding its old address to `docs/redirects.csv`.
- Redirects are written from `docs/redirects.csv` at build time. Never edit redirect rules by hand.
- Schema is built in `src/lib/seo.ts` from `/content`: `FinancialService` for the firm and each office, `Person` for each advisor, `Service` on service pages. Only mark up what is on the page.
- Share images are drawn at build time from each page's H1 and description (`scripts/share-images.mjs`). Nothing to commit.
- Google Tag Manager loads on the real domain only, and GA4 loads inside it. Never add gtag.js to the page code.
- Search engines are blocked until rlnash.com is the primary domain in Netlify. The preview is never indexed. Don't "fix" that.
- Git: work on a branch and open a pull request. Never force-push `main`. Once Rob and Matt edit in Pages CMS their saves land on `main` too, so pull before every push.
- Write everything here as if anyone can read it: files, commit messages and pull requests. Keep client questions, compliance correspondence, approval status and anything about other clients out.

## 6. Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local site at localhost:3000 |
| `npm run build` | Builds the site, then the sitemap, redirects, robots.txt, llms.txt and share images |
| `npm run check` | Copy check: compliance word list, writing rules, title and description lengths |
| `npm run links` | Built-site check: links, orphans, one H1, canonical, share image, schema, redirects. Run after a build |
| `npm run typecheck` | TypeScript |
| `npm run serve` | Serves the build the way Netlify does, at localhost:4173 |
