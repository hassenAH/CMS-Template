import { Container, Marquee } from '@/components/ui/Decor'
import { InlineText } from '@/components/ui/InlineText'
import { SmartLink } from '@/components/ui/SmartLink'
import type { LinkItem, SiteContent } from '@/types/content'

import { NewsletterForm } from './NewsletterForm'

/**
 * Footer, measured at 1440: newsletter block centered (heading 42px, form 560 wide), 1px rule,
 * sitemap in 3 columns of 235px + legal column right-aligned, credit row, then the giant
 * "Quadro —" wordmark marquee (380px from tablet, 210px on phones) clipped at the bottom.
 */
export function Footer({ site }: { site: SiteContent }) {
  const f = site.footer

  return (
    <footer data-header="dark" className="overflow-hidden bg-background pt-[var(--q-section-py)]">
      <Container>
        <div className="mx-auto flex flex-col items-center text-center">
          <h2 className="type-display-s uppercase">
            <InlineText runs={f.newsletter.heading} />
          </h2>
          <p className="mt-4 type-body text-subtle">{f.newsletter.text}</p>
          <div className="mt-16 w-full">
            <NewsletterForm
              placeholder={f.newsletter.placeholder}
              submitLabel={f.newsletter.submitLabel}
            />
          </div>
          <p className="mt-10 max-w-[480px] type-caption text-subtle">
            <InlineText runs={f.newsletter.legal} linkClassName="hover:text-accent" />
          </p>
        </div>

        <hr className="mt-20 border-0 border-t border-line" />

        <div className="mt-20 flex flex-col items-center gap-20 text-center md:flex-row md:items-start md:justify-between md:gap-10 md:text-left">
          <LinkColumn
            title={f.sitemap.title}
            links={f.sitemap.links}
            className="grid grid-cols-2 gap-y-5 md:grid-cols-[repeat(3,235px)] md:gap-x-[6.5px] md:gap-y-5"
          />
          <LinkColumn
            title={f.legal.title}
            links={f.legal.links}
            align="right"
            className="grid grid-cols-2 gap-y-5 md:grid-cols-1 md:gap-y-5"
          />
        </div>

        <div className="mt-20 flex flex-col items-center gap-8 text-center type-body-s text-subtle md:flex-row md:justify-between md:text-left">
          <p>
            <InlineText runs={f.credit} linkClassName="hover:underline" />
          </p>
          <p>{f.copyright}</p>
        </div>
      </Container>

      {/* The wordmark is cropped by the footer bottom edge, as on the reference. */}
      <div className="mt-[104px] h-[150px] md:h-[280px]">
        <Marquee className="type-watermark uppercase text-surface">{f.wordmark}</Marquee>
      </div>
    </footer>
  )
}

function LinkColumn({
  title,
  links,
  className,
  align = 'left',
}: {
  title: string
  links: LinkItem[]
  className?: string
  align?: 'left' | 'right'
}) {
  return (
    <nav
      aria-label={title}
      className={align === 'right' ? 'w-full md:w-[238px]' : 'w-full md:w-auto'}
    >
      <h2 className="type-eyebrow text-line">{title}</h2>
      <ul className={`mt-10 ${className ?? ''}`}>
        {links.map((link) => (
          <li key={link.href}>
            <SmartLink
              href={link.href}
              external={link.external}
              className="type-link transition-colors hover:text-accent"
            >
              {link.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
