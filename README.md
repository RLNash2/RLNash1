# rlnash.com

The website for Nash & Associates. 13 pages, built to be edited by the firm in Pages CMS and published only after compliance approval.

- Rules for working here: `AGENTS.md`
- How it is built, and what to watch for: `HANDOFF.md`
- How a change reaches the real site: `docs/compliance.md`
- Editing guide for Rob and Matt: `docs/pages-cms-guide.md`

## Run it

```
npm install
npm run dev        # localhost:3000
npm run build      # the full site in dist/client
npm run check      # copy and compliance word check
npm run links      # checks the built site
npm run serve      # serves the build at localhost:4173
```

Node 22 or newer.

## Where things live

| What | Where |
|---|---|
| Phones, offices, disclosures, regulatory links, GTM ID | `content/settings/site.yml` |
| Robert's and Matthew's bios and photos | `content/team/*.yml`, `public/images/team` |
| Service pages (the file name is the address) | `content/services/*.yml` |
| Words on every other page | `content/pages/*.yml` |
| Content loading and defaults | `content/lib.mjs`, `content/vite-plugin.mjs` |
| The Pages CMS screens | `.pages.yml` |
| Page layouts | `src/pages/*.tsx`, routes in `src/routes/*.tsx` |
| Header, footer, form, shared pieces | `src/components/*.tsx` |
| Titles, descriptions, canonical, Open Graph, schema | `src/lib/seo.ts` |
| Colors, fonts, spacing | `src/styles.css` |
| The consultation form's hidden copy for Netlify | `public/__forms.html` |
| Old address to new address | `docs/redirects.csv` |
| Sitemap tidy, redirects, robots.txt, llms.txt, share images | `scripts/postbuild.mjs`, `scripts/share-images.mjs` |
| Checks | `scripts/check.mjs`, `scripts/links.mjs` |
| Publishing | `.github/workflows/publish.yml` |

## Pages

| Address | Page | Old address |
|---|---|---|
| `/` | Home | `/index.php` |
| `/about` | About Nash & Associates | `/about.php` |
| `/robert-nash` | Robert Nash | `/robert-nash.php` |
| `/matthew-trefethen` | Matthew S. Trefethen, CRPS | `/matthew-trefethen.php` |
| `/services` | Overview of services | `/services.php` |
| `/financial-planning` | Financial Planning | `/financial-planning.php` |
| `/investment-management` | Investment Management | `/investment-management.php` |
| `/retirement-planning` | Retirement Planning | `/retirement-planning.php` |
| `/financial-checklist` | Financial checklist | `/financial-checklist.php` |
| `/what-we-offer` | What we offer | `/what-we-offer.php` |
| `/careers` | Careers | `/careers.php` |
| `/contact` | Contact, with the consultation form | `/contact.php` |
| `/privacy-policy` | Privacy policy | `/privacy-policy.php` |

## Settled choices

- Publishing is by hand, after Cambridge approves. No schedule.
- No testimonials, no performance language, no advertising tags.
- The form's questions are fixed in code.
- Consultation requests go to Robert@RLNash.com.
- The 100-family limit is Robert's service only. It doesn't apply to Matthew or to the firm.
