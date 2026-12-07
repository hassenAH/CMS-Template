import type { Inline } from '@/types/content'

import { Highlight } from './Highlight'
import { SmartLink } from './SmartLink'

/** Renders CMS inline runs: accent (coral text), highlight (coral block), bold, optional link. */
export function InlineText({ runs, linkClassName }: { runs: Inline; linkClassName?: string }) {
  return (
    <>
      {runs.map((run, i) => {
        let node: React.ReactNode = run.text
        if (run.mark === 'accent') node = <span className="text-accent">{node}</span>
        if (run.mark === 'highlight') node = <Highlight>{node}</Highlight>
        if (run.mark === 'bold') node = <strong className="font-bold text-text">{node}</strong>
        if (run.href)
          node = (
            <SmartLink href={run.href} className={linkClassName ?? 'hover:underline'}>
              {node}
            </SmartLink>
          )
        return <span key={i}>{node}</span>
      })}
    </>
  )
}

/** Plain-text version (aria-labels, meta tags). */
export const inlineToString = (runs: Inline) => runs.map((r) => r.text).join('')
