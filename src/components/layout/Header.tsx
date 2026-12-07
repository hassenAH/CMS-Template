'use client'

import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'

import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { NavLink } from '@/components/ui/NavLink'
import { cn } from '@/lib/cn'
import type { SiteContent } from '@/types/content'

import { MenuOverlay } from './MenuOverlay'

/**
 * Header theme follows the section underneath it. Sections opt in with
 * `data-header="light"` (white header over dark/photo backgrounds) or `"dark"` (black header).
 * Anything unmarked counts as dark (white page background).
 */
export type HeaderTheme = 'light' | 'dark'

function useHeaderTheme(): HeaderTheme {
  const [theme, setTheme] = useState<HeaderTheme>('dark')
  const pathname = usePathname()

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      // Probe the vertical middle of the header bar (≈ 50px from the top).
      const probe = 50
      const sections = document.querySelectorAll<HTMLElement>('[data-header]')
      let next: HeaderTheme = 'dark'
      for (const el of sections) {
        const r = el.getBoundingClientRect()
        if (r.top <= probe && r.bottom > probe) next = el.dataset.header as HeaderTheme
      }
      setTheme(next)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [pathname])

  return theme
}

export function Header({ site }: { site: SiteContent }) {
  const pageTheme = useHeaderTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const nav = site.navigation
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  // Over the black menu overlay the header is always light.
  const theme: HeaderTheme = menuOpen ? 'light' : pageTheme

  return (
    <>
      <header
        data-theme={theme}
        className={cn(
          'fixed inset-x-0 top-0 z-50 flex items-start justify-between p-[var(--q-header-padding)]',
          'transition-colors duration-[var(--q-duration-base)]',
          theme === 'light' ? 'text-inverse' : 'text-text',
        )}
      >
        <Logo name={site.name} tagline={site.tagline} />

        <nav aria-label="Main" className="hidden items-center gap-14 lg:flex">
          <ul className="flex items-center gap-14">
            {nav.links.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  active={pathname === link.href || pathname.startsWith(`${link.href}/`)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button href={nav.cta.href} variant={theme === 'light' ? 'light' : 'accent'}>
            {nav.cta.label}
          </Button>
        </nav>

        <Button
          className="lg:hidden"
          variant={theme === 'light' ? 'light' : 'accent'}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? nav.closeLabel : nav.menuLabel}
        </Button>
      </header>

      <MenuOverlay id="site-menu" open={menuOpen} onClose={closeMenu} navigation={nav} />
    </>
  )
}
