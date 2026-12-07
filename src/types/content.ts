/**
 * Content shapes shared by components. They mirror the Payload globals/fields added in M4, so the
 * local seed data in src/content/ can be swapped for CMS data in M6 without touching components.
 */

export type LinkItem = {
  label: string
  href: string
  /** Opens in a new tab with rel="noopener noreferrer". */
  external?: boolean
}

/**
 * A run of inline text. Headings and short copy are arrays of runs, so editors can mark words as
 * accent (coral text) or highlight (coral block behind white text) without splitting fields.
 */
export type InlineRun = {
  text: string
  mark?: 'accent' | 'highlight' | 'bold'
  href?: string
}
export type Inline = InlineRun[]

export type NavigationContent = {
  links: LinkItem[]
  cta: LinkItem
  menuLabel: string
  closeLabel: string
}

export type FooterContent = {
  newsletter: {
    heading: Inline
    text: string
    placeholder: string
    submitLabel: string
    legal: Inline
  }
  sitemap: { title: string; links: LinkItem[] }
  legal: { title: string; links: LinkItem[] }
  credit: Inline
  copyright: string
  /** Text repeated in the giant scrolling wordmark. */
  wordmark: string
}

export type SiteContent = {
  name: string
  tagline: string
  navigation: NavigationContent
  footer: FooterContent
}
