import { notFound } from 'next/navigation'

/**
 * The app has two root layouts ((site) and (payload)), so there is no app-wide not-found that can
 * use the site header/footer. Any URL no other route matches lands here and renders
 * (site)/not-found.tsx. Real pages (static or CMS-driven) always take precedence over this catch-all.
 */
export default function CatchAll() {
  notFound()
}
