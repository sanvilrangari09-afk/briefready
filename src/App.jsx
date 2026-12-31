import { useMemo, useState } from 'react'
import { FileSearch, Sparkles } from 'lucide-react'
import Header from './components/Header.jsx'
import RequestPanel from './components/RequestPanel.jsx'
import ReviewPanel from './components/ReviewPanel.jsx'
import {
  SAMPLE_BRIEF_META,
  SAMPLE_REQUEST_TEXT,
  SAMPLE_REVIEW_CATEGORIES,
} from './data/sampleBrief.js'
import { findVagueWords } from './utils/vagueWords.js'

export default function App() {
  const [requestText, setRequestText] = useState(SAMPLE_REQUEST_TEXT)
  const [mode, setMode] = useState('read') // 'read' | 'edit'
  const [activeQuote, setActiveQuote] = useState('')
  const [showSampleReview, setShowSampleReview] = useState(true)

  const vagueWords = useMemo(() => findVagueWords(requestText), [requestText])
  const totalVagueFlags = vagueWords.reduce((sum, item) => sum + item.count, 0)

  const isSampleModified =
    requestText.trim().length > 0 && requestText !== SAMPLE_REQUEST_TEXT

  const handleLoadSample = () => {
    setRequestText(SAMPLE_REQUEST_TEXT)
    setShowSampleReview(true)
    setActiveQuote('')
    setMode('read')
  }

  const handleClear = () => {
    setRequestText('')
    setShowSampleReview(false)
    setActiveQuote('')
    setMode('read')
  }

  const handleChangeText = (value) => {
    setRequestText(value)
    if (!value.trim()) {
      setShowSampleReview(false)
      setActiveQuote('')
    } else if (!showSampleReview) {
      // In Step 1, keep dummy review visible once text is pasted
      setShowSampleReview(true)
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
        hasContent={requestText.trim().length > 0}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Side-by-side responsive layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Original client request + flagged vague words */}
          <div className="lg:col-span-5">
            <RequestPanel
              requestText={requestText}
              onChangeText={handleChangeText}
              mode={mode}
              onChangeMode={setMode}
              activeQuote={activeQuote}
              onClearActiveQuote={() => setActiveQuote('')}
              onLoadSample={handleLoadSample}
              briefMeta={
                isSampleModified
                  ? { ...SAMPLE_BRIEF_META, clientName: 'Pasted request' }
                  : SAMPLE_BRIEF_META
              }
              isSampleModified={isSampleModified}
            />
          </div>

          {/* Right: 8-category review */}
          <div className="lg:col-span-7">
            {showSampleReview && requestText.trim().length > 0 ? (
              <ReviewPanel
                categories={SAMPLE_REVIEW_CATEGORIES}
                requestText={requestText}
                activeQuote={activeQuote}
                onSelectQuote={handleSelectQuote}
                vagueCount={totalVagueFlags}
              />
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
                  Paste a client request on the left or click{' '}
                  <strong className="font-semibold text-slate-900">Load sample</strong> to
                  preview the 8-part review: Deliverables, Features, Constraints, Dates,
                  Responsibilities, Pages, Content, and Definition of Done.
                </p>
                <button
                  type="button"
                  onClick={handleLoadSample}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Load sample</span>
                </button>
              </section>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-8 border-t border-slate-200 bg-white/80 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-slate-600 sm:px-6 lg:px-8">
          <span>
            <strong className="font-semibold text-slate-800">BriefReady</strong> · Step 1 UI
            prototype
          </span>
          <span>Using dummy sample data — no API calls yet.</span>
        </div>
      </footer>
    </div>
  )
}
