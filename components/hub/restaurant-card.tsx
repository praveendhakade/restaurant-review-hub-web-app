'use client'

import Image from 'next/image'
import { Check, MapPin, Moon, Plus, Star, Wallet } from 'lucide-react'
import { formatCost, type Restaurant } from '@/lib/restaurants'
import { cn } from '@/lib/utils'

type RestaurantCardProps = {
  restaurant: Restaurant
  selected: boolean
  compareDisabled: boolean
  onToggleCompare: (id: string) => void
  onReadReview: (id: string) => void
}

export function RestaurantCard({
  restaurant: r,
  selected,
  compareDisabled,
  onToggleCompare,
  onReadReview,
}: RestaurantCardProps) {
  return (
    <article
      className={cn(
        'group flex w-full flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg',
        selected && 'border-primary ring-2 ring-primary/20',
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={r.image}
          alt={r.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span className="rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
            {r.category}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-card/95 px-2.5 py-1 text-xs font-bold text-foreground shadow-sm">
            {r.rating.toFixed(1)}
            <Star className="size-3.5 fill-rating text-rating" aria-hidden="true" />
            <span className="font-medium text-muted-foreground">({r.reviews})</span>
            <span className="sr-only">
              rating from {r.reviews} reviews
            </span>
          </span>
        </div>
        {r.topPick && (
          <span className="absolute bottom-3 left-3 rounded-md bg-success px-2 py-1 text-xs font-bold uppercase tracking-wide text-success-foreground">
            Top Pick
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-heading text-lg font-semibold leading-snug text-balance">{r.name}</h3>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden="true" />
              {r.locality}
            </span>
            <span className="flex items-center gap-1">
              <Wallet className="size-3.5" aria-hidden="true" />
              {formatCost(r)} for two
            </span>
            {r.lateNight && (
              <span className="flex items-center gap-1">
                <Moon className="size-3.5" aria-hidden="true" />
                Till {r.closesAt}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Must-Try Dishes
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {r.mustTry.map((dish) => (
              <li
                key={dish}
                className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground"
              >
                {dish}
              </li>
            ))}
          </ul>
        </div>

        <p className="border-t pt-4 text-sm leading-relaxed text-pretty">
          <span className="font-semibold">Verdict: </span>
          {r.verdict}
        </p>

        <div className="mt-auto flex gap-2">
          <button
            type="button"
            onClick={() => onReadReview(r.id)}
            className="flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Read Full Review
          </button>
          <button
            type="button"
            aria-pressed={selected}
            disabled={compareDisabled}
            onClick={() => onToggleCompare(r.id)}
            title={compareDisabled ? 'You can compare up to 3 restaurants' : undefined}
            className={cn(
              'flex items-center gap-1.5 rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50',
              selected
                ? 'border-primary bg-secondary text-secondary-foreground'
                : 'hover:border-primary hover:text-primary',
            )}
          >
            {selected ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <Plus className="size-4" aria-hidden="true" />
            )}
            {selected ? 'Added' : 'Compare'}
            <span className="sr-only"> {r.name}</span>
          </button>
        </div>
      </div>
    </article>
  )
}
