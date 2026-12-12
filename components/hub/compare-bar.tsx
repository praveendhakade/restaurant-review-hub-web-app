'use client'

import Image from 'next/image'
import { Scale, X } from 'lucide-react'
import type { Restaurant } from '@/lib/restaurants'

type CompareBarProps = {
  items: Restaurant[]
  onRemove: (id: string) => void
  onClear: () => void
  onCompare: () => void
}

export function CompareBar({ items, onRemove, onClear, onCompare }: CompareBarProps) {
  if (items.length === 0) return null
  const ready = items.length >= 2

  return (
    <div
      role="region"
      aria-label="Comparison selection"
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 animate-in slide-in-from-bottom-full fade-in duration-300 sm:px-6 sm:pb-5"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-3 rounded-2xl border bg-card p-3 shadow-2xl sm:flex-row sm:items-center sm:p-4">
        <ul className="flex flex-1 gap-2 overflow-x-auto">
          {items.map((r) => (
            <li
              key={r.id}
              className="flex shrink-0 items-center gap-2 rounded-lg border bg-background py-1 pl-1 pr-2"
            >
              <span className="relative size-8 overflow-hidden rounded-md">
                <Image src={r.image} alt="" fill sizes="32px" className="object-cover" />
              </span>
              <span className="max-w-32 truncate text-sm font-medium">{r.name}</span>
              <button
                type="button"
                onClick={() => onRemove(r.id)}
                className="rounded p-0.5 text-muted-foreground hover:text-destructive"
              >
                <X className="size-3.5" aria-hidden="true" />
                <span className="sr-only">Remove {r.name}</span>
              </button>
            </li>
          ))}
          {Array.from({ length: 3 - items.length }).map((_, i) => (
            <li
              key={`empty-${i}`}
              aria-hidden="true"
              className="hidden shrink-0 items-center rounded-lg border border-dashed px-4 text-xs text-muted-foreground sm:flex"
            >
              Add a spot
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClear}
            className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={onCompare}
            disabled={!ready}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
          >
            <Scale className="size-4" aria-hidden="true" />
            {ready ? `Compare Now (${items.length})` : 'Pick 1 more'}
          </button>
        </div>
      </div>
    </div>
  )
}
