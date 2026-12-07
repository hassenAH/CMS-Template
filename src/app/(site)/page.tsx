import { Button } from '@/components/ui/Button'
import { Container, Watermark } from '@/components/ui/Decor'
import { Highlight } from '@/components/ui/Highlight'

// M1 placeholder. The real home page is built from CMS blocks in M2/M6.
export default function HomePage() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden text-center">
      <Watermark className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-surface">
        Quadro
      </Watermark>
      <Container className="relative">
        <p className="type-eyebrow text-muted">M1 · Design system</p>
        <h1 className="mt-6 type-display-l uppercase">
          Career clarity, <Highlight>on its way.</Highlight>
        </h1>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="/dev/styleguide">Style guide</Button>
          {/* /admin is a separate root layout (Payload), so a full page load is intended. */}
          <Button href="/admin" variant="dark">
            Admin
          </Button>
        </div>
      </Container>
    </section>
  )
}
