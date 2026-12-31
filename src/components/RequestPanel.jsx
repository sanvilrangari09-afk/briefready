import { useEffect, useMemo, useRef } from 'react'
import { AlertCircle, Eye, FileText, PencilLine, Sparkles } from 'lucide-react'
import {
  findVagueWords,
  splitByActiveQuote,
  splitByVagueWords,
} from '../utils/vagueWords.js'

function HighlightedText({ text, activeQuote, highlightRef }) {
  const quoteSegments = useMemo(
    () => splitByActiveQuote(text, activeQuote),
    [text, activeQuote],
  )

  return (
    <div className="whitespace-pre-wrap text-sm leading-7 text-slate-800">
      {quoteSegments.map((segment, segIdx) => {
        const innerParts = splitByVagueWords(segment.text)
        const content = innerParts.map((part, partIdx) => {
          if (part.type === 'vague') {
            return (
              <mark
                key={`${segIdx}-${partIdx}`}
                className="vague-mark"
                title={`Vague word: ${part.reason}`}
              >
                {part.value}
                <span className="ml-1 inline-block rounded border border-amber-400 bg-amber-100 px-1 py-0 align-middle text-[10px] font-bold tracking-wide text-amber-950 uppercase no-underline">
                  Vague
                </span>
              </mark>
            )
          }
          return <span key={`${segIdx}-${partIdx}`}>{part.value}</span>
        })

        if (segment.type === 'quote') {
          return (
            <mark
              key={`q-${segIdx}`}
              ref={highlightRef}
              className="quote-highlight"
            >
              <span className="sr-only">Selected quote: </span>
              {content}
            </mark>
          )
        }

        return <span key={`n-${segIdx}`}>{content}</span>
      })}
    </div>
  )
}

export default function RequestPanel({
  requestText,
  onChangeText,
  mode,
  onChangeMode,
  activeQuote,
  onClearActiveQuote,
  onLoadSample,
  briefMeta,
  isSampleModified,
}) {
  const highlightRef = useRef(null)
  const vagueWords = useMemo(() => findVagueWords(requestText), [requestText])
  const totalVagueCount = vagueWords.reduce((sum, item) => sum + item.count, 0)
  const wordCount = useMemo(() => {
    const trimmed = requestText.trim()
    return trimmed ? trimmed.split(/\s+/).length : 0
  }, [requestText])

  useEffect(() => {
    if (mode === 'read' && activeQuote && highlightRef.current) {
      highlightRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }
  }, [mode, activeQuote])

  const hasText = requestText.trim().length > 0

  return (
    <section
      aria-labelledby="original-request-heading"
      className="flex flex-col gap-4 lg:sticky lg:top-20"
    >
      {/* Main Request Card */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
          <div>
            <h2
              id="original-request-heading"
              className="text-sm font-bold text-slate-900"
            >
              Original Client Request
            </h2>
            <p className="text-xs text-slate-600">
              {hasText
                ? `${briefMeta.clientName} · ${wordCount} words`
                : 'Paste a client email, chat, or brief below'}
            </p>
          </div>

          {/* Mode Toggle */}
          <div
            role="group"
            aria-label="Request view mode"
            className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeMode('read')}
              aria-pressed={mode === 'read'}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                mode === 'read'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Read &amp; flags</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('edit')}
              aria-pressed={mode === 'edit'}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                mode === 'edit'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Paste / edit</span>
            </button>
          </div>
        </div>

        {/* Active quote indicator bar */}
        {mode === 'read' && activeQuote && hasText && (
          <div className="flex items-center justify-between gap-2 border-b border-blue-200 bg-blue-50 px-4 py-2 text-xs text-blue-950">
            <span>
              <strong className="font-semibold">Highlighted quote:</strong>{' '}
              matching text is underlined in blue below.
            </span>
            <button
              type="button"
              onClick={onClearActiveQuote}
              className="shrink-0 cursor-pointer rounded border border-blue-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-blue-900 hover:bg-blue-100"
            >
              Clear highlight
            </button>
          </div>
        )}

        {/* Notice if user edited text away from sample */}
        {isSampleModified && hasText && (
          <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-950">
            <strong className="font-semibold">Note:</strong> Vague words update live for your
            text. The review panel on the right still shows dummy sample data in Step 1.
          </div>
        )}

        {/* Body */}
        <div className="p-4 sm:p-5">
          {!hasText && mode === 'read' ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center">
              <FileText className="h-8 w-8 text-slate-400" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-slate-900">
                No client request added yet
              </p>
              <p className="mt-1 max-w-xs text-xs leading-5 text-slate-600">
                Paste a client message using Paste / edit, or load the sample bakery brief to
                preview BriefReady.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={onLoadSample}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Load sample</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeMode('edit')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Paste request</span>
                </button>
              </div>
            </div>
          ) : mode === 'edit' ? (
            <div>
              <label
                htmlFor="client-request-input"
                className="mb-2 block text-xs font-semibold text-slate-700"
              >
                Paste or edit the client&apos;s message
              </label>
              <textarea
                id="client-request-input"
                rows={12}
                value={requestText}
                onChange={(e) => onChangeText(e.target.value)}
                placeholder="Paste the client's email, WhatsApp message, or project request here..."
                className="w-full resize-y rounded-lg border border-slate-300 bg-white p-3 text-sm leading-6 text-slate-900 placeholder:text-slate-400 focus:border-slate-900"
              />
              <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
                <span>Switch to &quot;Read &amp; flags&quot; to inspect vague word highlights.</span>
                <button
                  type="button"
                  onClick={() => onChangeMode('read')}
                  className="cursor-pointer font-semibold text-slate-900 underline underline-offset-2 hover:text-slate-700"
                >
                  View flags
                </button>
              </div>
            </div>
          ) : (
            <div className="max-h-[420px] overflow-y-auto pr-1">
              <HighlightedText
                text={requestText}
                activeQuote={activeQuote}
                highlightRef={highlightRef}
              />
            </div>
          )}
        </div>

        {/* Legend (text-based, not color-only) */}
        {hasText && mode === 'read' && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 bg-slate-50/70 px-4 py-2.5 text-[11px] text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="rounded border border-amber-400 bg-amber-100 px-1 py-0 text-[10px] font-bold text-amber-950 uppercase">
                Vague
              </span>
              <span>Wavy underline = unclear word</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="rounded border-b-2 border-blue-600 bg-blue-100 px-1.5 py-0 text-[10px] font-semibold text-blue-950">
                Quote
              </span>
              <span>Selected review quote</span>
            </span>
          </div>
        )}
      </div>

      {/* Flagged Vague Words List */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-amber-50/60 px-4 py-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-800" aria-hidden="true" />
            <h3 className="text-sm font-bold text-slate-900">Flagged Vague Words</h3>
          </div>
          <span className="rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-950">
            {totalVagueCount} {totalVagueCount === 1 ? 'flag' : 'flags'}
          </span>
        </div>

        <div className="p-4">
          {vagueWords.length === 0 ? (
            <p className="text-xs leading-5 text-slate-600">
              {hasText
                ? 'No common vague words detected (like "modern", "simple", or "ASAP").'
                : 'Load the sample or paste text to automatically flag vague words.'}
            </p>
          ) : (
            <ul className="space-y-2.5">
              {vagueWords.map((item) => (
                <li
                  key={item.key}
                  className="rounded-lg border border-slate-200 bg-slate-50/60 p-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded border border-amber-400 bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-950 uppercase">
                        Vague
                      </span>
                      <span className="text-sm font-semibold text-slate-900">
                        &ldquo;{item.matchedText}&rdquo;
                      </span>
                    </div>
                    <span className="text-xs font-medium text-slate-600">
                      {item.count} {item.count === 1 ? 'occurrence' : 'occurrences'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-slate-700">{item.reason}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
