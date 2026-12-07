import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Accordion } from '@/components/ui/Accordion'
import { Button } from '@/components/ui/Button'
import { Eyebrow, Tag } from '@/components/ui/Chip'
import { Container, GridLines, Marquee, Watermark } from '@/components/ui/Decor'
import { Checkbox, Input, Textarea } from '@/components/ui/Field'
import { Highlight } from '@/components/ui/Highlight'
import { NavLink } from '@/components/ui/NavLink'
import { designTokens } from '@/config/design-tokens'

export const metadata: Metadata = { title: 'Style guide', robots: { index: false } }

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

const faq = [
  {
    question: 'Who is career coaching for?',
    answer:
      'Professionals at any stage who want a clearer direction, a better fit or a confident next step.',
  },
  {
    question: 'How long does a typical engagement last?',
    answer: 'Most clients work with us for six to twelve weeks, depending on the goal.',
  },
  {
    question: 'Do you offer online sessions?',
    answer: 'Yes. All sessions can be held online, in person, or a mix of both.',
  },
  {
    question: 'What happens in the first session?',
    answer: 'We map where you are, where you want to go and what is in the way.',
  },
]

/** Live catalogue of tokens and UI primitives. Hidden on the production deploy. */
export default function StyleguidePage() {
  if (process.env.CONTEXT === 'production') notFound()

  return (
    <div className="pt-40 pb-24">
      <Container className="space-y-24">
        <header>
          <Eyebrow>Design system</Eyebrow>
          <h1 className="mt-6 type-display-m uppercase">
            Style <Highlight>guide</Highlight>
          </h1>
          <p className="mt-4 max-w-xl type-body text-subtle">
            Every value here comes from <code>src/config/design-tokens.ts</code> through CSS
            variables. Resize the window to see the per-breakpoint values change.
          </p>
        </header>

        <Section title="Colors">
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {Object.entries(designTokens.color).map(([key, value]) => (
              <div key={key}>
                <div
                  className="h-20 rounded-md border border-line"
                  style={{ background: `var(--q-color-${kebab(key)})` }}
                />
                <p className="mt-2 type-label">{key}</p>
                <p className="type-caption text-muted">{value}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Typography">
          <div className="space-y-8">
            {Object.keys(designTokens.type).map((key) => (
              <div key={key} className="border-b border-line pb-6">
                <p className="type-caption text-muted">type-{kebab(key)}</p>
                <p className={`type-${kebab(key)} mt-2 overflow-hidden whitespace-nowrap`}>
                  Clarity for your next move
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Buttons & links">
          <div className="flex flex-wrap items-center gap-6">
            <Button>Let’s talk</Button>
            <Button variant="dark">Dark</Button>
            <div className="rounded-lg bg-overlay p-6">
              <Button variant="light">Light</Button>
            </div>
            <NavLink href="/dev/styleguide">Nav link</NavLink>
            <NavLink href="/dev/styleguide" active>
              Active
            </NavLink>
          </div>
        </Section>

        <Section title="Chips">
          <div className="flex flex-wrap items-center gap-4">
            <Eyebrow>Frequently asked questions</Eyebrow>
            <Tag tone="light">Career Transition</Tag>
            <div className="flex gap-4 rounded-lg bg-steel p-6">
              <Eyebrow tone="dark">Get in touch</Eyebrow>
              <Tag>Leadership</Tag>
            </div>
          </div>
        </Section>

        <Section title="Form fields">
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-5 rounded-lg bg-steel p-8">
              <Input label="Your name" />
              <Textarea label="Your message" />
              <Checkbox defaultChecked>Career direction</Checkbox>
              <Checkbox>Leadership growth</Checkbox>
            </div>
            <div className="space-y-5 p-8">
              <Input label="Enter your email" variant="underline" />
              <Checkbox tone="light">I agree to the privacy policy</Checkbox>
            </div>
          </div>
        </Section>

        <Section title="Accordion">
          <Accordion items={faq} />
        </Section>

        <Section title="Decor">
          <div className="relative h-60 overflow-hidden rounded-lg bg-steel">
            <GridLines />
            <Watermark className="absolute bottom-0 left-4 text-inverse/20">404</Watermark>
          </div>
          <Marquee className="mt-8 type-display-xl uppercase text-surface">Quadro — </Marquee>
        </Section>
      </Container>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-8 type-title-s uppercase">{title}</h2>
      {children}
    </section>
  )
}
