'use client'

import Image from 'next/image'
import { Car, Check, Clock, Lightbulb, MapPin, Star, Users, Wallet, X } from 'lucide-react'
import { formatCost, SCORE_LABELS, type Restaurant } from '@/lib/restaurants'
import { Modal } from './modal'

type ReviewModalProps = {
  restaurant: Restaurant | null
  onClose: () => void
  selected: boolean
  compareDisabled: boolean
  onToggleCompare: (id: string) => void
}

export function ReviewModal({
  restaurant: r,
  onClose,
  selected,
  compareDisabled,
  onToggleCompare,
}: ReviewModalProps) {
  if (!r) return null

  const scores = Object.entries(r.scores) as [keyof Restaurant['scores'], number][]

  return (
    <Modal
      open
      onClose={onClose}
      title={r.name}
      description={`${r.cuisine} · ${r.locality}`}
      className="sm:max-w-3xl"
    >
      <div className="relative aspect-[21/9] w-full bg-muted">
        <Image src={r.image} alt={r.imageAlt} fill sizes="768px" className="object-cover" />
      </div>

      <div className="flex flex-col gap-8 p-5 sm:p-6">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <span className="flex items-center gap-1.5 font-semibold">
            <Star className="size-4 fill-rating text-rating" aria-hidden="true" />
            {r.rating.toFixed(1)}
            <span className="font-normal text-muted-foreground">({r.reviews} reviews)</span>
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Wallet className="size-4" aria-hidden="true" />
            {formatCost(r)} for two
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="size-4" aria-hidden="true" />
            Closes {r.closesAt}
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="size-4" aria-hidden="true" />
            {r.locality}
          </span>
        </div>

        <section aria-labelledby="score-heading" className="flex flex-col gap-4">
          <h3 id="score-heading" className="font-heading text-base font-semibold">
            Score Breakdown
          </h3>
          <dl className="grid gap-4 sm:grid-cols-2">
            {scores.map(([key, value]) => (
              <div key={key} className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between text-sm">
                  <dt className="text-muted-foreground">{SCORE_LABELS[key]}</dt>
                  <dd className="font-semibold tabular-nums">{value.toFixed(1)}/10</dd>
                </div>
                <div
                  className="h-2 overflow-hidden rounded-full bg-muted"
                  role="progressbar"
                  aria-label={SCORE_LABELS[key]}
                  aria-valuenow={value}
                  aria-valuemin={0}
                  aria-valuemax={10}
                >
                  <div
                    className="h-full rounded-full bg-primary transition-[width] duration-700 ease-out"
                    style={{ width: `${value * 10}%` }}
                  />
                </div>
              </div>
            ))}
          </dl>
        </section>

        <div className="grid gap-6 sm:grid-cols-2">
          <section aria-labelledby="pros-heading" className="flex flex-col gap-3">
            <h3 id="pros-heading" className="font-heading text-base font-semibold">
              Pros
            </h3>
            <ul className="flex flex-col gap-2">
              {r.pros.map((p) => (
                <li key={p} className="flex gap-2 text-sm leading-relaxed">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="cons-heading" className="flex flex-col gap-3">
            <h3 id="cons-heading" className="font-heading text-base font-semibold">
              Cons
            </h3>
            <ul className="flex flex-col gap-2">
              {r.cons.map((c) => (
                <li key={c} className="flex gap-2 text-sm leading-relaxed">
                  <X className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="tips-heading" className="flex flex-col gap-3 rounded-xl bg-secondary p-5">
          <h3
            id="tips-heading"
            className="flex items-center gap-2 font-heading text-base font-semibold text-secondary-foreground"
          >
            <Lightbulb className="size-4" aria-hidden="true" />
            Visitor Tips
          </h3>
          <ul className="flex flex-col gap-2">
            {r.tips.map((t) => (
              <li key={t} className="text-sm leading-relaxed text-foreground">
                {t}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-primary/15 pt-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Car className="size-4" aria-hidden="true" />
              {r.parking}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="size-4" aria-hidden="true" />
              {r.seating}
            </span>
          </div>
        </section>

        <div className="flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-pretty">
            <span className="font-semibold">Trade-off: </span>
            <span className="text-muted-foreground">{r.tradeoff}</span>
          </p>
          <button
            type="button"
            aria-pressed={selected}
            disabled={compareDisabled}
            onClick={() => onToggleCompare(r.id)}
            className="shrink-0 rounded-lg border border-primary px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {selected ? 'Remove from Compare' : '+ Add to Compare'}
          </button>
        </div>
      </div>
    </Modal>
  )
}
