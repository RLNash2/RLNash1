import { imgSrcSet, imgUrl } from '@/lib/img'

/**
 * A portrait in a 4 by 5 box. Resized by Netlify's Image CDN on the live site (src/lib/img.ts),
 * so a photo uploaded in Pages CMS is handled like any other.
 */
export function Portrait({ src, alt, sizes = '(min-width: 1024px) 260px, 45vw', priority }: { src: string; alt: string; sizes?: string; priority?: boolean }) {
  if (!src) return <div className="portrait" role="img" aria-label={alt} />
  return (
    <div className="portrait">
      <img src={imgUrl(src, 800)} srcSet={imgSrcSet(src, [320, 480, 800, 1200])} sizes={sizes} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : 'auto'} />
    </div>
  )
}
