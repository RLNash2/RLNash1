# Compliance: how a change reaches the real site

Nash & Associates offers securities and advisory services through Cambridge. Cambridge reviews the firm's advertising, and this website is advertising. Robert submits changes to Cambridge as a PDF, and a review takes about 2 weeks.

This is a process note, not legal or compliance advice. The firm is responsible for compliance.

## The gate

Nothing goes to the `live` branch, which is the real site, without written approval.

1. **Change.** Work is done on `main`: through a pull request, or by Robert and Matthew in Pages CMS. `main` builds the preview site, which search engines never see.
2. **Freeze.** When the change is ready, nobody edits the pages in it until it is approved.
3. **PDF.** Make one PDF of every changed page from the preview, footer included. Robert submits it to Cambridge.
4. **Approval.** Cambridge approves in writing. The firm keeps the approval email, with its date and what it covered. Approvals aren't logged in this repo. If Cambridge asks for edits, make them on `main` and send the changed pages again.
5. **Publish.** In Pages CMS, "Publish the site" in the left menu, with the Cambridge box ticked (the job refuses to publish without it). Or GitHub, this repo, Actions, "Publish the site", Run workflow. Either way it copies `main` to `live`, and Netlify rebuilds the real site.

There is no publish schedule on this site and `.github/workflows/publish.yml` must never get one. A schedule would push unapproved edits live.

If something was saved in Pages CMS after the freeze, it is on `main` and would be published too. Before publishing, compare `main` with the approved PDF, or publish the exact commit that was approved. Compare the preview pages, not GitHub's line counts: a Pages CMS save rewrites the layout of the whole file, so a one-word edit can show as many changed lines.

Pages CMS edits `main`, but its branch menu also lists `live`. A save made on `live` skips steps 2 to 5 and goes straight to the real site. Edit on `main` only.

## The word list

The firm's own list. `npm run check` enforces it.

| Never | Read every use in context |
|---|---|
| guarantee, risk-free, assured, number one, "only advisor who" | safe, always, never, best, top, highest, lowest |

Also ruled out on this site:

- Testimonials, reviews, ratings and client quotes.
- Performance language: rates of return, "outperform", "beat the market", comparisons with other firms.
- Promises about an outcome.

The check also lists superlatives close to the firm's list (unparalleled, cutting edge, ensure) so a person reads each one. Those are warnings, not failures.

## Text that is never reworded

Shown exactly as stored, and changed only by the firm, through Cambridge:

- The 3 footer disclosure fields and the regulatory links in Site settings.
- The privacy policy.

In Pages CMS each of these fields carries the line "Compliance-approved text. Send changes to Cambridge before publishing."

## After launch

Every later edit follows the same 5 steps, including a one-word change. Edits are expected to be rare. Each publish uses 15 of Netlify's 300 free credits a month, so about 20 publishes a month fit on the Free plan.
