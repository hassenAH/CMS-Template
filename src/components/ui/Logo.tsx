import Link from 'next/link'

import { cn } from '@/lib/cn'

/**
 * Logo lockup, measured on the reference: 16px coral square rotated −16°, 5px gap, "QUADRO" 24px 900;
 * the tagline (14px 500) sits 5px below.
 */
export function Logo({
  name,
  tagline,
  className,
}: {
  name: string
  tagline?: string
  className?: string
}) {
  return (
    <Link href="/" aria-label={`${name}, home`} className={cn('inline-flex flex-col', className)}>
      <span className="flex items-center gap-[5px]">
        <span aria-hidden className="mt-0.5 size-4 shrink-0 -rotate-16 bg-accent" />
        <span className="type-logo">{name}</span>
      </span>
      {tagline && <span className="mt-[5px] type-body-s">{tagline}</span>}
    </Link>
  )
}
