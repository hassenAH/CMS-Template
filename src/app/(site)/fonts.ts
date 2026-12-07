import { Figtree } from 'next/font/google'

/** Self-hosted by next/font at build time. Exposes --font-figtree, which designTokens.font.sans uses. */
export const figtree = Figtree({
  subsets: ['latin'],
  weight: ['500', '700', '800', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-figtree',
})
