import { FileCheck2, RotateCcw, Sparkles } from 'lucide-react'

export default function Header({ onLoadSample, onClear, hasContent }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white"
            aria-hidden="true"
          >
            <FileCheck2 className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                BriefReady
              </h1>
              <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                Step 1 · Dummy data
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Review client project requests beside structured scope checks
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onLoadSample}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 sm:text-sm"
          >
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Load sample</span>
          </button>

          <button
            type="button"
            onClick={onClear}
            disabled={!hasContent}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </div>
    </header>
  )
}
