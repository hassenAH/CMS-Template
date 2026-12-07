import type { Metadata } from 'next'
import React from 'react'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { designTokens } from '@/config/design-tokens'
import { tokensToCss } from '@/config/tokens-to-css'
import { siteContent } from '@/content/site'
import '@/styles/globals.css'

import { figtree } from './fonts'

export const metadata: Metadata = {
  title: { default: 'Quadro', template: '%s — Quadro' },
  description:
    'Quadro helps you turn career uncertainty, scattered ideas, and tough decisions into a clear plan for what comes next.',
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  // M4 merges CMS overrides into the defaults here; the CSS stays server-rendered (no flash).
  const tokenCss = tokensToCss(designTokens)

  return (
    <html lang="en" className={figtree.variable}>
      <head>
        <style id="design-tokens" dangerouslySetInnerHTML={{ __html: tokenCss }} />
      </head>
      <body>
        <a
          href="#main"
          className="type-label sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-pill focus:bg-accent focus:px-6 focus:py-4 focus:text-accent-contrast"
        >
          Skip to content
        </a>
        <Header site={siteContent} />
        <main id="main">{children}</main>
        <Footer site={siteContent} />
      </body>
    </html>
  )
}
