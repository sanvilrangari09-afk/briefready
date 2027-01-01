import { LocateFixed, MessageSquareQuote, HelpCircle, ShieldAlert } from 'lucide-react'
import StatusBadge from './StatusBadge.jsx'

export default function ReviewItem({
  item,
  isQuoteSelected,
  quoteExistsInText,
  onSelectQuote,
}) {
  const showQuoteBox = item.status === 'Confirmed' || item.status === 'Unclear'

  return (
    <article
      className={`rounded-lg border p-3.5 transition sm:p-4 ${
        isQuoteSelected
          ? 'border-blue-400 bg-blue-50/30 ring-1 ring-blue-300'
          : 'border-slate-200 bg-white'
      }`}
    >
      {/* Item Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
          {item.titleAdjusted && (
            <p className="mt-0.5 text-[11px] text-slate-500">
              Title matched directly to client wording.
            </p>
          )}
        </div>
        <StatusBadge status={item.status} />
      </div>

      {/* Exact Quote (for Confirmed & Unclear only) */}
      {showQuoteBox ? (
        <div className="mt-3 rounded-md border border-slate-200 bg-slate-50 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-slate-700 uppercase">
              <MessageSquareQuote className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>Exact quote</span>
            </span>

            {quoteExistsInText ? (
              <button
                type="button"
                onClick={() => onSelectQuote(item.quote)}
                className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-800 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-900"
              >
                <LocateFixed className="h-3 w-3" aria-hidden="true" />
                <span>{isQuoteSelected ? 'Highlighted' : 'Find in text'}</span>
              </button>
            ) : (
              <span className="text-[11px] font-medium text-slate-500">
                Quote not found in current text
              </span>
            )}
          </div>

          <blockquote className="mt-1.5 border-l-2 border-slate-400 pl-3 text-xs leading-5 text-slate-800 italic sm:text-[13px]">
            &ldquo;{item.quote}&rdquo;
          </blockquote>
        </div>
      ) : (
        <div className="mt-2.5 space-y-2">
          <p className="rounded-md border border-dashed border-rose-200 bg-rose-50/50 px-3 py-2 text-xs text-rose-900">
            <strong className="font-semibold">No exact quote:</strong> Not mentioned in the
            client&apos;s request.
          </p>
          {item.downgradedFrom && (
            <p className="flex items-start gap-1.5 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950">
              <ShieldAlert
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-800"
                aria-hidden="true"
              />
              <span>
                Originally returned as{' '}
                <strong className="font-semibold">{item.downgradedFrom}</strong>, but its
                quote was not found verbatim in your text so status was set to{' '}
                <strong className="font-semibold">Missing</strong>.
              </span>
            </p>
          )}
        </div>
      )}

      {/* Question for the client */}
      <div className="mt-3 flex items-start gap-2 rounded-md border border-slate-200/80 bg-white px-3 py-2.5">
        <HelpCircle
          className="mt-0.5 h-4 w-4 shrink-0 text-slate-600"
          aria-hidden="true"
        />
        <div className="min-w-0">
          <span className="block text-[11px] font-bold tracking-wide text-slate-600 uppercase">
            Question for client
          </span>
          <p className="mt-0.5 text-xs leading-5 text-slate-800 sm:text-[13px]">
            {item.question}
          </p>
        </div>
      </div>
    </article>
  )
}
