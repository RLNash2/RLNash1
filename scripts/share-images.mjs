// Draws one 1200 x 630 share image per page at build time (the picture that shows when a link is
// texted or posted). Each is made from the page's own headline and description, with the logo, so
// nothing is committed and nothing goes stale: a headline changed in Pages CMS gets a new image on
// the next build. Text only, by design: no photos, no performance claims, nothing compliance hasn't
// already read on the page itself.
//
// satori turns the layout into SVG with the fonts' own outlines, and resvg turns that into a PNG,
// so the result is the same on Netlify as on any computer.
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'

const require = createRequire(import.meta.url)
const font = (pkg, file) => fs.readFileSync(path.join(path.dirname(require.resolve(`${pkg}/package.json`)), 'files', file))

const NAVY = '#0f2742'
const BLUE = '#4081cb'
const RED = '#d91433'
const SLATE = '#4a5868'

const h = (type, style, children) => ({ type, props: { style, children } })
export const shareKey = (p) => (p === '/' ? 'home' : p.replace(/^\/+|\/+$/g, '').replace(/\//g, '-'))

function card({ headline, description, siteName, mark }) {
  const size = headline.length > 58 ? 52 : headline.length > 36 ? 62 : 74
  return h('div', { width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#ffffff', padding: '72px 80px 64px' }, [
    h('div', { display: 'flex', flexDirection: 'column' }, [
      h('div', { display: 'flex', width: 112, height: 8 }, [h('div', { width: 72, height: 8, background: BLUE }), h('div', { width: 40, height: 8, background: RED })]),
      h('div', { marginTop: 40, fontFamily: 'Source Serif 4', fontWeight: 600, fontSize: size, lineHeight: 1.08, letterSpacing: '-0.02em', color: NAVY, maxWidth: 1000 }, headline),
      description ? h('div', { marginTop: 28, fontFamily: 'Public Sans', fontSize: 28, lineHeight: 1.4, color: SLATE, maxWidth: 960 }, description.length > 170 ? description.slice(0, description.lastIndexOf(' ', 170)) + '...' : description) : null,
    ]),
    h('div', { display: 'flex', alignItems: 'center' }, [
      { type: 'img', props: { src: mark, width: 76, height: 72 } },
      h('div', { marginLeft: 20, fontFamily: 'Source Serif 4', fontWeight: 600, fontSize: 38, color: NAVY, letterSpacing: '-0.01em' }, siteName),
    ]),
  ])
}

export async function drawShareImages(pages, { outDir, siteName }) {
  fs.mkdirSync(outDir, { recursive: true })
  const fonts = [
    { name: 'Source Serif 4', data: font('@fontsource/source-serif-4', 'source-serif-4-latin-600-normal.woff'), weight: 600, style: 'normal' },
    { name: 'Public Sans', data: font('@fontsource/public-sans', 'public-sans-latin-400-normal.woff'), weight: 400, style: 'normal' },
  ]
  const mark = `data:image/svg+xml;base64,${fs.readFileSync('public/images/brand/mark.svg').toString('base64')}`
  let n = 0
  for (const p of pages) {
    // The page's own H1. A page without one (it shouldn't happen) falls back to its title.
    const headline = p.h1 || p.title.replace(/\s*\|.*$/, '')
    const svg = await satori(card({ headline, description: p.description, siteName, mark }), { width: 1200, height: 630, fonts })
    fs.writeFileSync(path.join(outDir, `${shareKey(p.path)}.png`), new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng())
    n++
  }
  return n
}
