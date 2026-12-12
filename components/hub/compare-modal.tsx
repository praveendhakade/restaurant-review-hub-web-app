'use client'

import Image from 'next/image'
import { Star, Trophy, X } from 'lucide-react'
import { formatCost, type Restaurant } from '@/lib/restaurants'
import { cn } from '@/lib/utils'
import { Modal } from './modal'

type CompareModalProps = {
  open: boolean
  onClose: () => void
  items: Restaurant[]
  onRemove: (id: string) => void
}

const ROWS: { label: string; render: (r: Restaurant) => React.ReactNode }[] = [
  {
    label: 'Rating',
    render: (r) => (
      <span className="flex items-center gap-1 font-semibold">
        <Star className="size-4 fill-rating text-rating" aria-hidden="true" />
        {r.rating.toFixed(1)}
        <span className="font-normal text-muted-foreground">({r.reviews})</span>
      </span>
    ),
  },
  { label: 'Price for Two', render: (r) => formatCost(r) },
  { label: 'Cuisine / Dietary', render: (r) => r.cuisine },
  { label: 'Best For', render: (r) => r.bestFor },
  {
    label: 'Parking / Seating',
    render: (r) => (
      <span className="flex flex-col gap-0.5">
        <span>{r.parking}</span>
        <span className="text-muted-foreground">{r.seating}</span>
      </span>
    ),
  },
  { label: 'Must-Try Dish', render: (r) => r.mustTry[0] },
  { label: 'Main Trade-off', render: (r) => <span className="text-muted-foreground">{r.tradeoff}</span> },
]

export function CompareModal({ open, onClose, items, onRemove }: CompareModalProps) {
  const best = items.length >= 2 ? items.reduce((a, b) => (b.rating > a.rating ? b : a)) : null

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Head-to-Head Comparison"
      description={
        items.length >= 2
          ? `Comparing ${items.length} restaurants side by side.`
          : 'Select at least 2 restaurants (up to 3) using the Compare button on each card.'
      }
      className="sm:max-w-5xl"
    >
      {items.length === 0 ? (
        <p className="p-6 text-sm text-muted-foreground">Nothing selected yet.</p>
      ) : (
        <div className="overflow-x-auto p-4 sm:p-6">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-sm">
            <caption className="sr-only">Side-by-side comparison of selected restaurants</caption>
            <thead>
              <tr>
                <th scope="col" className="w-36 pb-4 align-bottom">
                  <span className="sr-only">Attribute</span>
                </th>
                {items.map((r) => (
                  <th key={r.id} scope="col" className="px-3 pb-4 align-bottom font-normal">
                    <div className="flex flex-col gap-3">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-muted">
                        <Image src={r.image} alt="" fill sizes="280px" className="object-cover" />
                        <button
                          type="button"
                          onClick={() => onRemove(r.id)}
                          className="absolute right-2 top-2 rounded-full bg-card/95 p-1 text-foreground shadow-sm transition-colors hover:text-destructive"
                        >
                          <X className="size-4" aria-hidden="true" />
                          <span className="sr-only">Remove {r.name}</span>
                        </button>
                        {best?.id === r.id && (
                          <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded-md bg-success px-2 py-0.5 text-xs font-bold text-success-foreground">
                            <Trophy className="size-3" aria-hidden="true" />
                            Top Rated
                          </span>
                        )}
                      </div>
                      <span className="font-heading text-base font-semibold leading-snug text-balance">
                        {r.name}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr key={row.label} className={cn(i % 2 === 0 && 'bg-muted/60')}>
                  <th
                    scope="row"
                    className="rounded-l-lg px-3 py-3 align-top text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    {row.label}
                  </th>
                  {items.map((r, j) => (
                    <td
                      key={r.id}
                      className={cn(
                        'px-3 py-3 align-top leading-relaxed',
                        j === items.length - 1 && 'rounded-r-lg',
                      )}
                    >
                      {row.render(r)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Modal>
  )
}
