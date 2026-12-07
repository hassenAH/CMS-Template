import { cn } from '@/lib/cn'

/** Centered content column: 1140px max, 20px gutter on phones, 30px from tablet up. */
export function Container({
  children,
  className,
  as: Tag = 'div',
}: {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'section' | 'header' | 'footer' | 'nav'
}) {
  return <Tag className={cn('container-site', className)}>{children}</Tag>
}

/** Giant pale background word ("SERVICES /", "404", "THE PROCESS"). Decorative only. */
export function Watermark({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'pointer-events-none block whitespace-nowrap select-none type-watermark',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Thin vertical lines over gradient sections (5 columns at 1440 on the reference). */
export function GridLines({
  columns = 5,
  tone = 'dark',
  className,
}: {
  columns?: number
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 flex', className)}>
      {Array.from({ length: columns }, (_, i) => (
        <div
          key={i}
          className={cn(
            'flex-1',
            i > 0 && 'border-l',
            tone === 'dark' ? 'border-line-inverse/50' : 'border-line/50',
          )}
        />
      ))}
    </div>
  )
}

/**
 * Infinite horizontal marquee: the content is rendered twice and the track slides by 50%.
 * Pauses for prefers-reduced-motion (global rule in globals.css).
 */
export function Marquee({
  children,
  className,
  reverse,
}: {
  children: React.ReactNode
  className?: string
  reverse?: boolean
}) {
  return (
    <div aria-hidden className={cn('overflow-hidden', className)}>
      <div
        className="flex w-max animate-[q-marquee_var(--q-marquee-duration)_linear_infinite]"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        <div className="shrink-0 whitespace-nowrap">{children}</div>
        <div className="shrink-0 whitespace-nowrap">{children}</div>
      </div>
    </div>
  )
}
