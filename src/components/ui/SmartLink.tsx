import Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'

type Props = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & {
  href: string
  /** Force a new tab. External URLs (http…) always open in a new tab. */
  external?: boolean
}

const isExternal = (href: string) => /^(https?:)?\/\//.test(href)
const isNonNavigable = (href: string) => /^(mailto:|tel:|#)/.test(href)

/** Internal paths use next/link (client navigation); external, mailto: and # use a plain <a>. */
export function SmartLink({ href, external, children, ...rest }: Props) {
  if (external || isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    )
  }
  if (isNonNavigable(href)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  )
}
