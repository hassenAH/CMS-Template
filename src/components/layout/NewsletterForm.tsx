'use client'

import { useState } from 'react'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Field'

/**
 * Newsletter signup. M1: validates and shows a confirmation only; M6 posts it to the
 * Payload `subscribers` collection through a server action.
 */
export function NewsletterForm({
  placeholder,
  submitLabel,
}: {
  placeholder: string
  submitLabel: string
}) {
  const [status, setStatus] = useState<'idle' | 'done'>('idle')

  return (
    <form
      className="mx-auto flex w-full max-w-[560px] flex-col items-stretch gap-5 md:flex-row md:items-end"
      onSubmit={(e) => {
        e.preventDefault()
        setStatus('done')
      }}
    >
      <Input
        label={placeholder}
        type="email"
        name="email"
        required
        autoComplete="email"
        variant="underline"
        className="md:w-[360px]"
      />
      <Button type="submit" variant="accent" className="md:w-[180px]">
        {submitLabel}
      </Button>
      <p role="status" aria-live="polite" className="sr-only">
        {status === 'done' ? 'Thanks, you’re on the list.' : ''}
      </p>
    </form>
  )
}
