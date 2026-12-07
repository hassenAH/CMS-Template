import { cn } from '@/lib/cn'

export type Tone = 'light' | 'dark'

/**
 * Small pill labels.
 *  - Eyebrow: section label ("FREQUENTLY ASKED QUESTIONS"): 12px 800 uppercase, padding 12/18.
 *  - Tag: topic chip on stories/testimonials ("Career Transition"): 12px 500.
 * tone="dark" is for dark/gradient backgrounds (navy 25% fill, white text).
 */
const tones: Record<Tone, string> = {
  light: 'bg-surface text-text',
  dark: 'bg-line text-inverse',
}

export function Eyebrow({
  children,
  tone = 'light',
  className,
}: {
  children: React.ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <p
      className={cn(
        'inline-block rounded-pill px-[18px] py-3 type-eyebrow',
        tones[tone],
        className,
      )}
    >
      {children}
    </p>
  )
}

export function Tag({
  children,
  tone = 'dark',
  className,
}: {
  children: React.ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <span
      className={cn('inline-block rounded-pill px-3 py-1.5 type-caption', tones[tone], className)}
    >
      {children}
    </span>
  )
}
