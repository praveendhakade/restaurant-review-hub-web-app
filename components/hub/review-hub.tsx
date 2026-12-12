'use client'

import { useCallback, useMemo, useState } from 'react'
import { SearchX } from 'lucide-react'
import { isBudget, restaurants, type Category, type SortKey } from '@/lib/restaurants'
import { SiteHeader } from './site-header'
import { FilterBar, type Toggles } from './filter-bar'
import { RestaurantCard } from './restaurant-card'
import { ReviewModal } from './review-modal'
import { CompareModal } from './compare-modal'
import { CompareBar } from './compare-bar'

const MAX_COMPARE = 3

export function ReviewHub() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category>('All')
  const [toggles, setToggles] = useState<Toggles>({ pureVeg: false, lateNight: false, budget: false })
  const [sort, setSort] = useState<SortKey>('rating')
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [reviewId, setReviewId] = useState<string | null>(null)
  const [compareOpen, setCompareOpen] = useState(false)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = restaurants.filter((r) => {
      if (category !== 'All' && r.category !== category) return false
      if (toggles.pureVeg && !r.pureVeg) return false
      if (toggles.lateNight && !r.lateNight) return false
      if (toggles.budget && !isBudget(r)) return false
      if (!q) return true
      return [r.name, r.locality, r.cuisine, ...r.mustTry].some((s) => s.toLowerCase().includes(q))
    })
    return filtered.sort((a, b) => {
      if (sort === 'reviews') return b.reviews - a.reviews
      if (sort === 'price') return a.costMin - b.costMin
      return b.rating - a.rating
    })
  }, [query, category, toggles, sort])

  const compareItems = useMemo(
    () => compareIds.map((id) => restaurants.find((r) => r.id === id)!).filter(Boolean),
    [compareIds],
  )

  const toggleCompare = useCallback((id: string) => {
    setCompareIds((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : ids.length >= MAX_COMPARE ? ids : [...ids, id],
    )
  }, [])

  const removeCompare = useCallback((id: string) => {
    setCompareIds((ids) => ids.filter((x) => x !== id))
  }, [])

  const closeReview = useCallback(() => setReviewId(null), [])
  const closeCompare = useCallback(() => setCompareOpen(false), [])

  const resetFilters = () => {
    setQuery('')
    setCategory('All')
    setToggles({ pureVeg: false, lateNight: false, budget: false })
  }

  const isFull = compareIds.length >= MAX_COMPARE
  const reviewRestaurant = restaurants.find((r) => r.id === reviewId) ?? null

  return (
    <>
      <SiteHeader
        query={query}
        onQueryChange={setQuery}
        compareCount={compareIds.length}
        onOpenCompare={() => setCompareOpen(true)}
      />
      <main className="pb-32">
        <FilterBar
          category={category}
          onCategoryChange={setCategory}
          toggles={toggles}
          onToggle={(key) => setToggles((t) => ({ ...t, [key]: !t[key] }))}
          sort={sort}
          onSortChange={setSort}
        />

        <section aria-labelledby="results-heading" className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="results-heading" className="font-heading text-xl font-semibold">
              {category === 'All' ? 'All Spots' : category}
            </h2>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {visible.length} {visible.length === 1 ? 'result' : 'results'}
              {compareIds.length > 0 && ` · ${compareIds.length}/${MAX_COMPARE} in compare`}
            </p>
          </div>

          {visible.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((r, i) => (
                <div
                  key={r.id}
                  className="flex animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-500"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <RestaurantCard
                    restaurant={r}
                    selected={compareIds.includes(r.id)}
                    compareDisabled={isFull && !compareIds.includes(r.id)}
                    onToggleCompare={toggleCompare}
                    onReadReview={setReviewId}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
              <SearchX className="size-8 text-muted-foreground" aria-hidden="true" />
              <p className="font-heading text-lg font-semibold">No spots match those filters</p>
              <p className="max-w-sm text-sm text-muted-foreground">
                Try a different dish or street, or loosen a filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Reset filters
              </button>
            </div>
          )}
        </section>
      </main>

      <CompareBar
        items={compareItems}
        onRemove={removeCompare}
        onClear={() => setCompareIds([])}
        onCompare={() => setCompareOpen(true)}
      />

      <ReviewModal
        restaurant={reviewRestaurant}
        onClose={closeReview}
        selected={reviewId ? compareIds.includes(reviewId) : false}
        compareDisabled={isFull && !!reviewId && !compareIds.includes(reviewId)}
        onToggleCompare={toggleCompare}
      />
      <CompareModal open={compareOpen} onClose={closeCompare} items={compareItems} onRemove={removeCompare} />
    </>
  )
}
