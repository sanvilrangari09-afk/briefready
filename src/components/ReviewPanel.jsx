import { useMemo, useState } from 'react'
import { Check, Copy, Cpu, ListChecks, ShieldCheck } from 'lucide-react'
import ReviewItem from './ReviewItem.jsx'

const FILTER_OPTIONS = ['All', 'Confirmed', 'Unclear', 'Missing']

export default function ReviewPanel({
  categories,
  requestText,
  activeQuote,
  onSelectQuote,
  vagueCount,
  verification,
  provider,
  providerLabel,
  fallbackUsed,
  fallbackReason,
  isOutdated,
}) {
  const [statusFilter, setStatusFilter] = useState('All')
  const [copied, setCopied] = useState(false)

  // Totals across all 8 categories
  const stats = useMemo(() => {
    const counts = { total: 0, Confirmed: 0, Unclear: 0, Missing: 0 }
    for (const category of categories) {
      for (const item of category.items) {
        counts.total += 1
        if (counts[item.status] !== undefined) {
          counts[item.status] += 1
        }
      }
    }
    return counts
  }, [categories])

  const filteredCategories = useMemo(() => {
    return categories
      .map((category) => {
        const items =
          statusFilter === 'All'
            ? category.items
            : category.items.filter((item) => item.status === statusFilter)
        return { ...category, visibleItems: items }
      })
      .filter((category) => statusFilter === 'All' || category.visibleItems.length > 0)
  }, [categories, statusFilter])

  const questionCount = stats.Unclear + stats.Missing

  const handleCopyQuestions = async () => {
    if (questionCount === 0) return

    const lines = [
      'Hi, thanks for sharing your brief! A few quick questions before we finalize scope:',
      '',
    ]
    let number = 1
    for (const category of categories) {
      for (const item of category.items) {
        if (item.status === 'Unclear' || item.status === 'Missing') {
          lines.push(`${number}. [${category.title} · ${item.status}] ${item.question}`)
          number += 1
        }
      }
    }

    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section aria-labelledby="brief-review-heading" className="flex flex-col gap-4">
      {/* Outdated banner */}
      {isOutdated && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950">
          <strong className="font-semibold">Showing previous review:</strong> You edited
          the request text after this analysis. Click{' '}
          <strong className="font-semibold">Review brief</strong> to analyze the updated
          text.
        </div>
      )}

      {/* Summary & Filters Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <ListChecks className="h-4 w-4 text-slate-800" aria-hidden="true" />
              <h2 id="brief-review-heading" className="text-base font-bold text-slate-900">
                Brief Review
              </h2>
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-900">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                <span>8 categories · Verified quotes</span>
              </span>
              
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Every Confirmed and Unclear quote is checked verbatim against your pasted
              text in code.
              {fallbackUsed && fallbackReason ? ` (${fallbackReason}.)` : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyQuestions}
            disabled={questionCount === 0}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>Copied questions</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy client questions</span>
              </>
            )}
          </button>
        </div>

        {/* Verification summary note when code adjusted any items */}
        {verification &&
          (verification.downgradedCount > 0 || verification.titlesAdjustedCount > 0) && (
            <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
              <strong className="font-semibold">Automatic checks applied:</strong>{' '}
              {verification.downgradedCount > 0 && (
                <span>
                  {verification.downgradedCount}{' '}
                  {verification.downgradedCount === 1 ? 'item was' : 'items were'}{' '}
                  downgraded to Missing because the quote was not found verbatim.{' '}
                </span>
              )}
              {verification.titlesAdjustedCount > 0 && (
                <span>
                  {verification.titlesAdjustedCount}{' '}
                  {verification.titlesAdjustedCount === 1 ? 'title was' : 'titles were'}{' '}
                  matched directly to client wording.
                </span>
              )}
            </div>
          )}

        {/* Summary Counters (always labelled in text) */}
        <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2">
            <dt className="text-[11px] font-semibold text-emerald-900">Confirmed</dt>
            <dd className="text-lg font-bold text-emerald-950">{stats.Confirmed}</dd>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-2">
            <dt className="text-[11px] font-semibold text-amber-950">Unclear</dt>
            <dd className="text-lg font-bold text-amber-950">{stats.Unclear}</dd>
          </div>
          <div className="rounded-lg border border-rose-200 bg-rose-50/70 px-3 py-2">
            <dt className="text-[11px] font-semibold text-rose-900">Missing</dt>
            <dd className="text-lg font-bold text-rose-950">{stats.Missing}</dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
            <dt className="text-[11px] font-semibold text-slate-700">Vague flags</dt>
            <dd className="text-lg font-bold text-slate-900">{vagueCount}</dd>
          </div>
        </dl>

        {/* Status Filter Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          <span className="mr-1 text-xs font-semibold text-slate-600">Filter:</span>
          {FILTER_OPTIONS.map((option) => {
            const isActive = statusFilter === option
            const count = option === 'All' ? stats.total : stats[option]
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isActive}
                onClick={() => setStatusFilter(option)}
                className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  isActive
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {option} ({count})
              </button>
            )
          })}
        </div>

        {/* Quick Jump Links to All 8 Categories */}
        <nav
          aria-label="Brief categories"
          className="mt-3 flex flex-wrap items-center gap-1.5"
        >
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#cat-${category.id}`}
              className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-200 hover:text-slate-900"
            >
              {category.title}
            </a>
          ))}
        </nav>
      </div>

      {/* Category Cards */}
      <div className="space-y-4">
        {filteredCategories.map((category) => {
          const catConfirmed = category.items.filter((i) => i.status === 'Confirmed').length
          const catUnclear = category.items.filter((i) => i.status === 'Unclear').length
          const catMissing = category.items.filter((i) => i.status === 'Missing').length

          return (
            <section
              key={category.id}
              id={`cat-${category.id}`}
              className="scroll-mt-24 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-3 sm:px-5">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 sm:text-[15px]">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-600">{category.description}</p>
                </div>

                {/* Text counts per category */}
                <p className="text-[11px] font-medium text-slate-700">
                  {catConfirmed} Confirmed · {catUnclear} Unclear · {catMissing} Missing
                </p>
              </div>

              <div className="space-y-3 p-3.5 sm:p-4">
                {category.visibleItems.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-4 text-center text-xs text-slate-600">
                    No items identified for this category.
                  </p>
                ) : (
                  category.visibleItems.map((item) => {
                    const quoteExistsInText =
                      item.quoteVerified !== false &&
                      Boolean(item.quote) &&
                      Boolean(requestText) &&
                      requestText.includes(item.quote)

                    return (
                      <ReviewItem
                        key={item.id}
                        item={item}
                        isQuoteSelected={Boolean(activeQuote) && activeQuote === item.quote}
                        quoteExistsInText={quoteExistsInText}
                        onSelectQuote={onSelectQuote}
                      />
                    )
                  })
                )}
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}
