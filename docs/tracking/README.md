# Tracking

Google Tag Manager loads GA4. The site pushes events into `dataLayer` from `src/lib/track.ts`, and GTM passes them on. Keep this page and that file in step.

Status: the site code is in place, and nothing loads until a Tag Manager container ID is entered in Site settings. The privacy policy doesn't mention analytics, so turning this on means a policy update and a Cambridge review first.

## Rules for this site

- **No personal details in the dataLayer.** No names, emails, phone numbers, asset ranges, goals or messages. The only form answer sent is the office chosen.
- **No advertising tags.** Advertising storage is denied in the consent defaults (`src/routes/__root.tsx`) and there is no ad-cookie switch. Adding an ad tag changes the privacy policy and needs a compliance review first.
- GTM loads only on the real domain, the day rlnash.com becomes the primary domain in Netlify, and only once a container ID is in Site settings. The preview and local builds never reach GA4. `TRACKING=true npm run build` forces it on for a test build.
- GA4 loads once, inside GTM. Never add gtag.js to the page code.

## Events

| Event | Sent by | When | Parameters | GA4 key event |
|---|---|---|---|---|
| `consultation_request` | Site | The consultation form is sent and Netlify answers OK | `form_name` = `consultation_request`, `office` = `indianapolis`, `venice` or `virtual` | Yes, the only primary one |
| `form_start` | Site | First typing or choice in the form, once per page view | `form_name` | No |
| `phone_click` | GTM link click | A `tel:` link | `cta_location`, `link_url` | Optional |
| `email_click` | GTM link click | A `mailto:` link | `cta_location` | Optional |
| `consult_click` | GTM link click | A link to `/contact#consultation` | `cta_location`, `link_text` | No |
| `regulatory_click` (optional) | GTM link click | Form CRS and BrokerCheck links | `link_url` | No |

`cta_location` comes from the nearest `data-track` attribute: `navbar`, `mobile_menu`, `hero`, `services`, `page_body`, `closing_cta`, `consultation_form`, `footer`.

## To turn it on

1. The firm updates the privacy policy and Cambridge approves it.
2. Create a GTM container and a GA4 property owned by the firm. If the firm has an older GA4 property, reuse it to keep its history.
3. Build the tags for the events above, plus `content_group`. Put the container ID in Site settings.
4. Check in GTM Preview on the live site, publish the container, then set up GA4: key event, custom dimensions (`form_name`, `office`, `cta_location`, `page_type`), 14-month retention, Form interactions off, internal traffic, Search Console link.

## Tested so far

In a headless browser against a local build, with the form send stubbed: `form_start` fires once, `consultation_request` fires once after a successful send with `office` only, and nothing fires when a step is incomplete. Anything inside GTM or GA4 still needs testing when it is turned on.
