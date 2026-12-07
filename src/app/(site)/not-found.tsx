import type { Metadata } from 'next'

import { Button } from '@/components/ui/Button'
import { GridLines, Watermark } from '@/components/ui/Decor'
import { Highlight } from '@/components/ui/Highlight'

export const metadata: Metadata = { title: 'Page not found' }

/**
 * 404, after the reference: blue-grey gradient with pink corners, 5 grid lines, giant pale "404"
 * behind "PAGE NOT FOUND." and a white pill back home. The gradient is approximated from tokens;
 * M2 refines it together with the other gradient sections.
 */
const gradient = [
  'radial-gradient(60% 50% at 0% 100%, color-mix(in srgb, var(--q-color-accent) 45%, transparent), transparent)',
  'radial-gradient(40% 40% at 100% 0%, color-mix(in srgb, var(--q-color-accent) 35%, transparent), transparent)',
  'linear-gradient(160deg, var(--q-color-fog) 0%, var(--q-color-steel) 45%, color-mix(in srgb, var(--q-color-steel), var(--q-color-text) 45%) 100%)',
].join(', ')

export default function NotFound() {
  return (
    <section
      data-header="light"
      className="relative flex min-h-svh items-center justify-center overflow-hidden text-center text-inverse"
      style={{ background: gradient }}
    >
      <GridLines />
      <Watermark className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-inverse/15">
        <span style={{ fontSize: 'clamp(220px, 42vw, 610px)' }}>404</span>
      </Watermark>
      <div className="relative px-5">
        <h1 className="type-display-l uppercase">
          Page <Highlight>Not found.</Highlight>
        </h1>
        <p className="mt-14 type-body-l">The page you are looking for could not be found.</p>
        <Button href="/" variant="light" className="mt-7">
          Back to homepage
        </Button>
      </div>
    </section>
  )
}
