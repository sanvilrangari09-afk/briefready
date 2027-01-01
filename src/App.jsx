import { useEffect, useMemo, useRef, useState } from 'react'
import { AlertTriangle, FileSearch, Loader2, RefreshCw, Sparkles } from 'lucide-react'
import Header from './components/Header.jsx'
import RequestPanel from './components/RequestPanel.jsx'
import BriefPanel from './components/BriefPanel.jsx'
import ReviewPanel from './components/ReviewPanel.jsx'
import { MAX_INPUT_LENGTH } from './constants/brief.js'
import { SAMPLE_REQUEST_TEXT } from './data/sampleBrief.js'
import { findVagueWords } from './utils/vagueWords.js'

const CLIENT_TIMEOUT_MS = 90_000

const STORE = 'briefready-draft'
function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORE)) || {}
  } catch {
    return {}
  }
}

export default function App() {
  const [saved] = useState(loadSaved)
  const [requestText, setRequestText] = useState(saved.requestText || '')
  const [mode, setMode] = useState('edit') // 'edit' | 'read'
  const [activeQuote, setActiveQuote] = useState('')
  const [reviewResult, setReviewResult] = useState(saved.reviewResult || null)
  const [reviewedText, setReviewedText] = useState(saved.reviewedText || '')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [validationError, setValidationError] = useState('')
  const abortControllerRef = useRef(null)

  const vagueWords = useMemo(() => findVagueWords(requestText), [requestText])
  const totalVagueFlags = vagueWords.reduce((sum, item) => sum + item.count, 0)
  const isOverLimit = requestText.length > MAX_INPUT_LENGTH
  const isReviewOutdated = Boolean(reviewResult) && requestText !== reviewedText

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify({ requestText, reviewResult, reviewedText }))
    } catch {
      // Storage can be blocked; the app still works without saving.
    }
  }, [requestText, reviewResult, reviewedText])

  const cancelInFlight = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      abortControllerRef.current = null
    }
    setIsLoading(false)
  }

  // "Load sample" only fills the text box — it does not call the API or load dummy results.
  const handleLoadSample = () => {
    cancelInFlight()
    setRequestText(SAMPLE_REQUEST_TEXT)
    setMode('edit')
    setActiveQuote('')
    setReviewResult(null)
    setReviewedText('')
    setError('')
    setValidationError('')
  }

  const handleClear = () => {
    cancelInFlight()
    setRequestText('')
    setMode('edit')
    setActiveQuote('')
    setReviewResult(null)
    setReviewedText('')
    setError('')
    setValidationError('')
  }

  const handleChangeText = (value) => {
    setRequestText(value)
    setValidationError('')
    setError('')
    if (!value.trim()) {
      setReviewResult(null)
      setReviewedText('')
      setActiveQuote('')
    }
  }

  const handleReview = async (override) => {
    const text = typeof override === 'string' ? override : requestText
    const previous = typeof override === 'string' ? reviewResult?.categories : null
    setError('')
    setValidationError('')

    if (!text.trim()) {
      setValidationError('Paste a client request before clicking Review brief.')
      return
    }

    if (text.length > MAX_INPUT_LENGTH) {
      setValidationError(
        `Input is too long (${text.length.toLocaleString()} / ${MAX_INPUT_LENGTH.toLocaleString()} characters). Shorten the text and try again.`,
      )
      return
    }

    cancelInFlight()
    const controller = new AbortController()
    abortControllerRef.current = controller
    let timedOut = false
    const timeoutId = window.setTimeout(() => {
      timedOut = true
      controller.abort()
    }, CLIENT_TIMEOUT_MS)

    setIsLoading(true)
    setActiveQuote('')

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      })

      let payload = null
      try {
        payload = await response.json()
      } catch {
        payload = null
      }

      if (!response.ok) {
        const message =
          payload?.error ||
          (response.status === 429
            ? 'Too many requests right now. Please wait a moment and try again.'
            : response.status >= 500
              ? 'The review service ran into a server error. Please try again.'
              : `Could not review this brief (HTTP ${response.status}).`)
        setError(message)
        return
      }

      if (!payload || !Array.isArray(payload.categories)) {
        setError('Received an unexpected response from the review service. Please try again.')
        return
      }

      if (previous) {
        const count = (c, status) => c?.items.filter((i) => i.status === status).length || 0
        payload.changes = payload.categories.flatMap((c) => {
          const old = previous.find((p) => p.id === c.id)
          return ['Confirmed', 'Unclear', 'Missing']
            .filter((st) => count(old, st) !== count(c, st))
            .map((st) => `${c.title}: ${st} ${count(old, st)} → ${count(c, st)}`)
        })
      }
      setReviewResult(payload)
      setReviewedText(text)
      setRequestText(text)
      setMode('read')
    } catch (err) {
      if (timedOut) {
        setError('The review timed out before Gemini finished responding. Please try again.')
        return
      }
      if (controller.signal.aborted || err?.name === 'AbortError') {
        return
      }
      const detail = err?.message ? ` (${err.message})` : ''
      setError(
        `Could not reach the review service${detail}. Check that npm run dev is running and try again.`,
      )
    } finally {
      window.clearTimeout(timeoutId)
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null
        setIsLoading(false)
      }
    }
  }

  const handleSelectQuote = (quote) => {
    setActiveQuote((prev) => (prev === quote ? '' : quote))
    setMode('read')
  }

  return (
    <div className="min-h-screen bg-[#F6F6F3] text-slate-900">
      <Header
        onLoadSample={handleLoadSample}
        onClear={handleClear}
        hasContent={requestText.trim().length > 0 || Boolean(reviewResult)}
        isLoading={isLoading}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Side-by-side responsive layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Original client request + Review button + flagged vague words */}
          <div className="lg:col-span-5">
            <RequestPanel
              requestText={requestText}
              onChangeText={handleChangeText}
              mode={mode}
              onChangeMode={setMode}
              activeQuote={activeQuote}
              onClearActiveQuote={() => setActiveQuote('')}
              onLoadSample={handleLoadSample}
              onReview={handleReview}
              isLoading={isLoading}
              isOverLimit={isOverLimit}
              isReviewOutdated={isReviewOutdated}
              maxChars={MAX_INPUT_LENGTH}
              validationError={validationError}
            />
          </div>

          {/* Right: Real Gemini 8-category review */}
          <div className="lg:col-span-7">
            {isLoading ? (
              <section
                role="status"
                aria-live="polite"
                aria-busy="true"
                className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-16 text-center shadow-xs"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-900"
                  aria-hidden="true"
                >
                  <Loader2 className="h-6 w-6 animate-spin" />
                </div>
                <h2 className="mt-4 text-base font-bold text-slate-900">
                  Reviewing your brief…
                </h2>
                <p className="mt-1.5 max-w-md text-sm leading-6 text-slate-600">
  Checking project requirements, identifying missing details, and verifying
  the evidence from your original request.
</p>
              </section>
            ) : error ? (
              <section
                role="alert"
                className="flex flex-col items-center justify-center rounded-xl border border-rose-200 bg-white px-6 py-14 text-center shadow-xs"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-700"
                  aria-hidden="true"
                >
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-base font-bold text-slate-900">Could not complete review</h2>
                <p className="mt-1.5 max-w-md text-sm leading-6 text-rose-900">{error}</p>
                <button
                  type="button"
                  onClick={handleReview}
                  disabled={!requestText.trim() || isOverLimit}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>Try again</span>
                </button>
              </section>
            ) : reviewResult ? (
              <div className="space-y-6">
              <BriefPanel
                key={reviewResult.meta?.analyzedAt}
                categories={reviewResult.categories}
                drafts={reviewResult.drafts}
                onChange={(drafts) => setReviewResult((r) => ({ ...r, drafts }))}
                isOutdated={isReviewOutdated}
                changes={reviewResult.changes}
                onReply={(reply) => handleReview(`${requestText}\n\nClient reply:\n${reply}`)}
              />
              <ReviewPanel
                categories={reviewResult.categories}
                requestText={requestText}
                activeQuote={activeQuote}
                onSelectQuote={handleSelectQuote}
                vagueCount={totalVagueFlags}
                verification={reviewResult.meta?.quoteVerification}
                provider={reviewResult.meta?.provider}
                providerLabel={reviewResult.meta?.providerLabel}
                fallbackUsed={reviewResult.meta?.fallbackUsed}
                fallbackReason={reviewResult.meta?.fallbackReason}
                isOutdated={isReviewOutdated}
              />
              </div>
            ) : (
              <section
                aria-label="Brief review empty state"
                className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-600"
                  aria-hidden="true"
                >
                  <FileSearch className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-base font-bold text-slate-900">
                  Ready to review a client brief
                </h2>
                <p className="mt-1.5 max-w-md text-sm leading-6 text-slate-600">
                  Paste a client request on the left (or click{' '}
                  <strong className="font-semibold text-slate-900">Load sample</strong> to
                  fill the text box), then click{' '}
                  <strong className="font-semibold text-slate-900">Review brief</strong>{' '}
                  to analyze Deliverables, Features, Constraints, Dates, Responsibilities,
                  Pages, Content, and Definition of Done.
                </p>
                {!requestText.trim() && (
                  <button
                    type="button"
                    onClick={handleLoadSample}
                    className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Load sample</span>
                  </button>
                )}
              </section>
            )}
          </div>
        </div>
      </main>

      
    </div>
  )
}
