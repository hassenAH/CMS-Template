import { cn } from '@/lib/cn'

/**
 * Coral block behind white text ("a puzzle?", "NOT FOUND.", "TALK.").
 * The block is a slightly rotated pseudo-element so the text itself stays straight and selectable.
 */
export function Highlight({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'relative z-0 inline-block px-[0.06em] text-accent-contrast',
        "before:absolute before:-inset-x-[0.02em] before:-inset-y-[0.04em] before:-z-10 before:content-['']",
        'before:-rotate-[1.5deg] before:bg-accent',
        className,
      )}
    >
      {children}
    </span>
  )
}
