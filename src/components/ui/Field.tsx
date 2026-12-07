'use client'

import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes, useId } from 'react'

import { cn } from '@/lib/cn'

import type { Tone } from './Chip'

/**
 * Form controls, measured on the reference contact form:
 *  - boxed (on dark/gradient): square corners, navy 25% fill, 12px padding, 18px white text.
 *  - underline (newsletter, on white): transparent, 1px bottom line, 40px tall, black text.
 * Labels are visually hidden (the reference uses placeholders), but always present for screen readers.
 */
const boxed =
  'w-full rounded-none bg-line p-3 type-input text-inverse placeholder:text-inverse-muted ' +
  'outline-none transition-shadow focus-visible:shadow-[inset_0_0_0_1px_var(--q-color-line-inverse)]'

const underline =
  'h-10 w-full rounded-none border-0 border-b border-line bg-transparent type-input text-text ' +
  'placeholder:text-line outline-none transition-colors focus-visible:border-text'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  variant?: 'boxed' | 'underline'
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, variant = 'boxed', error, className, id, ...rest },
  ref,
) {
  const autoId = useId()
  const inputId = id ?? autoId
  return (
    <div className={className}>
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        placeholder={rest.placeholder ?? label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={variant === 'boxed' ? boxed : underline}
        {...rest}
      />
      {error && (
        <p id={`${inputId}-error`} className="mt-2 type-caption text-accent">
          {error}
        </p>
      )}
    </div>
  )
})

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string }

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, className, id, ...rest },
  ref,
) {
  const autoId = useId()
  const fieldId = id ?? autoId
  return (
    <div className={cn('flex flex-col', className)}>
      <label htmlFor={fieldId} className="sr-only">
        {label}
      </label>
      <textarea
        ref={ref}
        id={fieldId}
        placeholder={rest.placeholder ?? label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        className={cn(boxed, 'min-h-40 flex-1 resize-none')}
        {...rest}
      />
      {error && (
        <p id={`${fieldId}-error`} className="mt-2 type-caption text-accent">
          {error}
        </p>
      )}
    </div>
  )
})

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  children: React.ReactNode
  tone?: Tone
}

/** 20px square, navy 25% fill; checked shows a white tick (dark tone) or black tick (light tone). */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { children, tone = 'dark', className, ...rest },
  ref,
) {
  return (
    <label
      className={cn(
        'inline-flex cursor-pointer items-start gap-2.5 type-body-s',
        tone === 'dark' ? 'text-inverse' : 'text-text',
        className,
      )}
    >
      <input
        ref={ref}
        type="checkbox"
        className={cn('checkbox-tick mt-px', tone === 'dark' ? 'text-inverse' : 'text-text')}
        {...rest}
      />
      <span>{children}</span>
    </label>
  )
})
