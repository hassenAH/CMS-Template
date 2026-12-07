'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

import { Button } from '@/components/ui/Button'
import { SmartLink } from '@/components/ui/SmartLink'
import { cn } from '@/lib/cn'
import type { NavigationContent } from '@/types/content'

/**
 * Full-screen black menu (below 1200px). Links 24px 900, centered, ~55px pitch; white CTA pill
 * 240px wide, 40px below. Locks page scroll, closes on Escape and on navigation, and moves focus
 * into the menu when it opens.
 */
export function MenuOverlay({
  id,
  open,
  onClose,
  navigation,
}: {
  id: string
  open: boolean
  onClose: () => void
  navigation: NavigationContent
}) {
  const pathname = usePathname()
  const ref = useRef<HTMLDivElement>(null)
  const lastPath = useRef(pathname)

  // Close when the route changes.
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname
      onClose()
    }
  }, [pathname, onClose])

  useEffect(() => {
    if (!open) return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    ref.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      document.documentElement.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  // Above lg the overlay can't be opened; close it if the window grows while open.
  useEffect(() => {
    if (!open) return
    const mq = window.matchMedia('(min-width: 1200px)')
    const onChange = () => mq.matches && onClose()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [open, onClose])

  return (
    <div
      id={id}
      ref={ref}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        'fixed inset-0 z-40 flex flex-col items-center justify-center bg-overlay text-inverse lg:hidden',
        'transition-opacity duration-[var(--q-duration-base)] ease-out',
        open ? 'opacity-100' : 'pointer-events-none opacity-0',
      )}
    >
      <nav aria-label="Menu">
        <ul className="flex flex-col items-center gap-[17px]">
          {navigation.links.map((link, i) => (
            <li
              key={link.href}
              className={cn(
                'transition-[opacity,translate] duration-[var(--q-duration-slow)] ease-out',
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
              )}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
            >
              <SmartLink href={link.href} className="block py-1.5 type-menu hover:text-accent">
                {link.label}
              </SmartLink>
            </li>
          ))}
        </ul>
      </nav>
      <Button href={navigation.cta.href} variant="light" className="mt-10 w-60">
        {navigation.cta.label}
      </Button>
    </div>
  )
}
