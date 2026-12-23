import { asset } from '@/lib/asset'
import { site } from '@/lib/content'

/**
 * The logo: the bull and bear mark (vector artwork from the firm's own NAA_Logo.ai) with the firm's
 * name set in the site's heading typeface. The old site set the name in a script that exists only
 * as a small picture. If the firm sends the script wordmark as a vector file and wants it kept,
 * this is the one place to swap it in (docs/design-direction.md).
 */
export function Brand({ reversed = false, size = 'md' }: { reversed?: boolean; size?: 'md' | 'lg' }) {
  return (
    <span className="flex items-center gap-3">
      <img src={asset('/images/brand/mark.svg')} alt="" width={355} height={338} className={size === 'lg' ? 'h-14 w-auto' : 'h-10 w-auto lg:h-12'} />
      <span className={`font-display font-semibold leading-none tracking-tight ${size === 'lg' ? 'text-[1.75rem]' : 'text-[1.3125rem] lg:text-2xl'} ${reversed ? 'text-white' : 'text-navy'}`}>{site.name}</span>
    </span>
  )
}
