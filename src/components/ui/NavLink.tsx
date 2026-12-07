import { cn } from '@/lib/cn'

import { SmartLink } from './SmartLink'

type Props = {
  href: string
  children: React.ReactNode
  active?: boolean
  className?: string
}

/**
 * Header link: 14px 800 uppercase with a 1px underline 2px below the text.
 * Hover: the line draws in from the left; on leave it exits to the right (transform-origin swap).
 */
export function NavLink({ href, children, active, className }: Props) {
  return (
    <SmartLink
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group/nav relative inline-block py-1 type-label',
        'after:absolute after:inset-x-0 after:bottom-[1px] after:h-px after:bg-current',
        'after:origin-right after:scale-x-0 after:transition-transform',
        'after:duration-[var(--q-duration-base)] after:ease-out',
        'hover:after:origin-left hover:after:scale-x-100',
        'focus-visible:after:origin-left focus-visible:after:scale-x-100',
        active && 'after:scale-x-100',
        className,
      )}
    >
      {children}
    </SmartLink>
  )
}
