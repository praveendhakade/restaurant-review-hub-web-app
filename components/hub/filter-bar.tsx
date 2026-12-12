'use client'

import { Leaf, Moon, Wallet, ArrowDownUp } from 'lucide-react'
import { CATEGORIES, SORT_OPTIONS, type Category, type SortKey } from '@/lib/restaurants'
import { cn } from '@/lib/utils'

export type Toggles = {
  pureVeg: boolean
  lateNight: boolean
  budget: boolean
}

type FilterBarProps = {
  category: Category
  onCategoryChange: (c: Category) => void
  toggles: Toggles
  onToggle: (key: keyof Toggles) => void
  sort: SortKey
  onSortChange: (s: SortKey) => void
}

const TOGGLE_DEFS: { key: keyof Toggles; label: string; icon: typeof Leaf }[] = [
  { key: 'pureVeg', label: 'Pure Veg Only', icon: Leaf },
  { key: 'lateNight', label: 'Late Night (Open Past 11 PM)', icon: Moon },
  { key: 'budget', label: 'Budget Friendly (₹200–₹400)', icon: Wallet },
]

export function FilterBar({
  category,
  onCategoryChange,
  toggles,
  onToggle,
  sort,
  onSortChange,
}: FilterBarProps) {
  return (
    <section aria-labelledby="hero-title" className="border-b bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-6 pt-10 sm:px-6 sm:pt-14">
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            8 spots · tested in person
          </p>
          <h1
            id="hero-title"
            className="font-heading text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl"
          >
            Honest Reviews & Head-to-Head Comparisons of Local Restaurants.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty">
            Scored on food, speed, ambiance, and value — then lined up side by side so you can pick
            tonight&apos;s dinner in a minute, not an hour.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div role="group" aria-label="Category" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {CATEGORIES.map((c) => {
              const active = c === category
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCategoryChange(c)}
                  className={cn(
                    'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all',
                    active
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'bg-card text-foreground hover:border-primary/50 hover:text-primary',
                  )}
                >
                  {c}
                </button>
              )
            })}
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filters" className="flex flex-wrap gap-2">
              {TOGGLE_DEFS.map(({ key, label, icon: Icon }) => {
                const active = toggles[key]
                return (
                  <button
                    key={key}
                    type="button"
                    role="switch"
                    aria-checked={active}
                    onClick={() => onToggle(key)}
                    className={cn(
                      'flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors',
                      active
                        ? 'border-primary bg-secondary font-medium text-secondary-foreground'
                        : 'bg-background text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2">
              <ArrowDownUp className="size-4 text-muted-foreground" aria-hidden="true" />
              <label htmlFor="sort" className="text-sm text-muted-foreground">
                Sort
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => onSortChange(e.target.value as SortKey)}
                className="h-9 rounded-lg border bg-background px-3 text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
