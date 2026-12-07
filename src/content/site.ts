import type { SiteContent } from '@/types/content'

/**
 * Global site content (header, menu, footer).
 * Temporary local source until M6, when it is read from the Payload globals (navigation, footer,
 * siteSettings) seeded with these same values. Copy taken from the reference site; see the
 * licensing note in PROJECT_PLAN.md §0.
 */
export const siteContent: SiteContent = {
  name: 'Quadro',
  tagline: 'Career Coaching & Mentoring',

  navigation: {
    links: [
      { label: 'Services', href: '/services' },
      { label: 'About', href: '/about' },
      { label: 'Stories', href: '/stories' },
      { label: 'Insights', href: '/insights' },
    ],
    cta: { label: 'Let’s talk', href: '/contact' },
    menuLabel: 'Menu',
    closeLabel: 'Close',
  },

  footer: {
    newsletter: {
      heading: [{ text: 'Career notes', mark: 'accent' }, { text: ' from Quadro.' }],
      text: 'Occasional insights on career decisions, professional growth, and making your next move with clarity.',
      placeholder: 'Enter your email',
      submitLabel: 'Join the list',
      legal: [
        {
          text: 'By subscribing, you agree to receive emails from Quadro. You can unsubscribe at any time. Read our ',
        },
        { text: 'Privacy Policy.', mark: 'bold', href: '/legal/privacy-policy' },
      ],
    },
    sitemap: {
      title: 'Sitemap',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'About', href: '/about' },
        { label: 'Stories', href: '/stories' },
        { label: 'Client Story', href: '/stories/brian' },
        { label: 'Insights', href: '/insights' },
        {
          label: 'Article',
          href: '/insights/you-dont-need-a-career-change-you-may-need-a-better-direction',
        },
        { label: 'Contact', href: '/contact' },
        { label: '404', href: '/404' },
      ],
    },
    legal: {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/legal/privacy-policy' },
        { label: 'Terms of Use', href: '/legal/terms-of-use' },
        { label: 'Cookie Policy', href: '/legal/cookie-policy' },
      ],
    },
    credit: [
      { text: 'Framer', mark: 'accent', href: 'https://www.framer.com' },
      { text: ' Template handcrafted by ' },
      { text: 'Anton Drukarov', mark: 'accent', href: 'https://framer.link/drukarov' },
    ],
    copyright: 'Copyright 2026 Quadro. All rights reserved.',
    wordmark: 'Quadro — ',
  },
}
