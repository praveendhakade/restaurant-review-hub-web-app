'use client'

import { Scale, Search, UtensilsCrossed } from 'lucide-react'

type SiteHeaderProps = {
  query: string
  onQueryChange: (value: string) => void
  compareCount: number
  onOpenCompare: () => void
}

export function SiteHeader({ query, onQueryChange, compareCount, onOpenCompare }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b bg-card/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:flex-nowrap sm:gap-6 sm:px-6">
        <a href="#" className="flex items-center gap-2" aria-label="BetulBites home">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <UtensilsCrossed className="size-5" aria-hidden="true" />
          </span>
          <span className="font-heading text-lg font-bold tracking-tight">
            Betul<span className="text-primary">Bites</span>
          </span>
        </a>

        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="order-3 w-full sm:order-none sm:flex-1"
        >
          <label htmlFor="site-search" className="sr-only">
            Search restaurants, dishes, or streets
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id="site-search"
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search by restaurant, dish, or street…"
              className="h-10 w-full rounded-full border bg-background pl-9 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </form>

        <button
          type="button"
          onClick={onOpenCompare}
          className="ml-auto flex h-10 items-center gap-2 rounded-full border bg-card px-4 text-sm font-medium transition-colors hover:border-primary hover:text-primary sm:ml-0"
        >
          <Scale className="size-4" aria-hidden="true" />
          Compare
          <span
            className={
              compareCount > 0
                ? 'flex size-5 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground'
                : 'flex size-5 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground'
            }
          >
            {compareCount}
          </span>
          <span className="sr-only">restaurants selected</span>
        </button>
      </div>
    </header>
  )
}
