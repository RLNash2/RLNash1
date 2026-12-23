# Design direction

This page wins over any mockup, and the tokens in `src/styles.css` follow it.

## The brief

Current, trustworthy, solid. Keep the blue and red on the logo.

## The idea

The firm advises a select number of families, and 2 people do the advising. So the first screen shows the firm's own line and the 2 advisors, not a stock photo. Everything else stays quiet: left-aligned type, a heading beside its text, thin rules between sections, and one red button.

## Color

Blue, red and sky are read from the firm's vector logo file.

| Name | Hex | Where it is used |
|---|---|---|
| Navy | `#0F2742` | Headings and the closing band |
| Blue (logo) | `#4081CB` | The bar, list marks and other shapes |
| Blue Deep | `#1F5AA0` | Links, outlines, focus rings |
| Red (logo) | `#D91433` | The consultation button and the red end of the bar |
| Red Deep | `#B00F2A` | The button when pointed at |
| Sky (logo) | `#9CC2EA` | Small text on navy |
| Ink | `#17202B` | Body text |
| Slate | `#4A5868` | Secondary text |
| Mist | `#EFF4FA` | Tinted bands and the footer |
| Line | `#D3DDE8` | Rules |

Contrast, checked for every text and background pair in use (4.5 to 1 is the minimum for body text):

| Text | Background | Ratio |
|---|---|---|
| Ink | White | 16.4 |
| Ink | Mist | 14.9 |
| Navy | White | 15.1 |
| Slate | White | 7.3 |
| Slate | Mist | 6.6 |
| Blue Deep | White | 6.9 |
| Blue Deep | Mist | 6.3 |
| White | Red | 5.1 |
| White | Red Deep | 7.1 |
| White | Navy | 15.1 |
| Sky | Navy | 8.2 |
| Logo blue | White | 4.0, so it is never used for text |

Red is used for one thing, the button that asks for a consultation. On an investment site red also reads as a falling market, so it stays off headings, numbers and backgrounds.

## Type

| Role | Typeface | Notes |
|---|---|---|
| Headings | Source Serif 4, semibold | A sturdy serif. Sentence case |
| Everything else | Public Sans | Plain and very readable at small sizes, which matters for the disclosures |

Both are free and self-hosted, so no visitor data goes to a font service. Public Sans was made for the U.S. government's web design system, which suits "trustworthy" and "solid". Body text is 17 px. The footer disclosures are 14 px at full contrast, never smaller.

## The logo

- The mark is the bull and bear, taken from the firm's vector file, unchanged.
- The name is set in the heading typeface beside it. The old site used a script for the name, and that script exists only as a small picture, which blurs on sharp screens and is hard to read at phone size.

## The signature

One short bar above each page's headline: blue for two thirds, red for the rest. It comes from the logo's two halves. It also runs across the top of the dark band at the foot of each page. There is no other decoration.

## Photos

- The 2 advisors, in black and white, 4 by 5. Black and white makes a pair of 2 photos taken at different times, in different light.
- No stock photos.
- Headshots work best at 1200 px or more on the longest side, taller than wide.

## Layout, page by page

| Page | Layout |
|---|---|
| Home | Headline and opening paragraph beside the 2 portraits. 3 facts. Services as a ruled list. 2 sections of copy. Consultation band |
| About, Services overview, Financial checklist, What we offer, Careers, Privacy policy | Headline and opening paragraph, then sections with the heading on the left and the text on the right |
| Financial Planning, Investment Management, Retirement Planning | The same, plus questions and answers (hidden until there are some) and related services |
| Robert, Matthew | Name, title and contact links beside the portrait, then the bio, services and qualifications |
| Contact | Both offices and the email, then the 2-step consultation form |

## Motion

Almost none. The menu opens, the form moves from step 1 to step 2, and buttons change color when pointed at. Nothing animates on scroll.
