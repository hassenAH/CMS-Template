'use client'

import { useId, useState } from 'react'

import { cn } from '@/lib/cn'

export type AccordionItem = { question: string; answer: React.ReactNode }

/**
 * FAQ item, measured on the reference: 40px vertical padding, 1px separator, question 17px 700,
 * answer 14px 70% black, 34px coral "+" that turns 45° into "×" when open.
 * Height animates with the grid-rows 0fr → 1fr technique (no JS measuring).
 */
export function AccordionRow({
  item,
  defaultOpen = false,
}: {
  item: AccordionItem
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()

  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-trigger`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between gap-6 py-10 text-left type-link"
        >
          <span>{item.question}</span>
          <PlusIcon open={open} />
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        className={cn(
          'grid transition-[grid-template-rows] duration-[var(--q-duration-base)] ease-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              'pr-14 pb-10 -mt-4 type-body-s text-subtle transition-opacity duration-[var(--q-duration-base)]',
              open ? 'opacity-100' : 'opacity-0',
            )}
          >
            {item.answer}
          </div>
        </div>
      </div>
    </div>
  )
}

function PlusIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 34 34"
      className={cn(
        'size-[34px] shrink-0 text-accent transition-transform duration-[var(--q-duration-base)] ease-out',
        open && 'rotate-45',
      )}
    >
      <path d="M17 8v18M8 17h18" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  )
}

/** Two columns from tablet up, like the reference FAQ. */
export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  const half = Math.ceil(items.length / 2)
  const columns = [items.slice(0, half), items.slice(half)]
  return (
    <div className={cn('grid gap-x-40 md:grid-cols-2', className)}>
      {columns.map((col, i) => (
        <div key={i}>
          {col.map((item) => (
            <AccordionRow key={item.question} item={item} />
          ))}
        </div>
      ))}
    </div>
  )
}
