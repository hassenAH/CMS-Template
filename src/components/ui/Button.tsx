import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { SmartLink } from './SmartLink'

export type ButtonVariant = 'accent' | 'light' | 'dark'

const variants: Record<ButtonVariant, { root: string; dot: string }> = {
  accent: { root: 'bg-accent text-accent-contrast', dot: 'bg-accent-contrast' },
  light: { root: 'bg-inverse text-text', dot: 'bg-text' },
  dark: { root: 'bg-text text-inverse', dot: 'bg-inverse' },
}

/**
 * Pill button (measured on the reference): padding 15/30/14/26, 14px 800 uppercase label.
 * Hover: a 4px dot fades in before the label and the padding re-balances to 23/23, so the label
 * slides right while the pill keeps its width.
 */
const base =
  'group/button inline-flex items-center justify-center whitespace-nowrap rounded-pill ' +
  'pt-[15px] pb-[14px] pl-[26px] pr-[30px] type-label ' +
  'transition-[padding] duration-[var(--q-duration-base)] ease-out ' +
  'hover:pl-[23px] hover:pr-[23px] focus-visible:pl-[23px] focus-visible:pr-[23px] ' +
  'disabled:pointer-events-none disabled:opacity-50'

const dotBase =
  'size-1 shrink-0 rounded-full opacity-0 mr-0 ' +
  'transition-[opacity,margin] duration-[var(--q-duration-base)] ease-out ' +
  'group-hover/button:opacity-100 group-hover/button:mr-2.5 ' +
  'group-focus-visible/button:opacity-100 group-focus-visible/button:mr-2.5'

type CommonProps = {
  variant?: ButtonVariant
  className?: string
  children: ReactNode
}

type LinkProps = CommonProps & { href: string; external?: boolean }
type NativeProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { href?: undefined }

export function Button(props: LinkProps | NativeProps) {
  const { variant = 'accent', className, children } = props
  const v = variants[variant]
  const content = (
    <>
      <span aria-hidden className={cn(dotBase, v.dot)} />
      <span>{children}</span>
    </>
  )

  if (props.href !== undefined) {
    return (
      <SmartLink
        href={props.href}
        external={props.external}
        className={cn(base, v.root, className)}
      >
        {content}
      </SmartLink>
    )
  }

  const { variant: _v, className: _c, children: _ch, href: _h, type = 'button', ...rest } = props
  return (
    <button type={type} className={cn(base, v.root, className)} {...rest}>
      {content}
    </button>
  )
}
