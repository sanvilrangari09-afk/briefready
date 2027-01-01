import { useState } from 'react'

const TBC = 'To be confirmed'

function buildDrafts(categories) {
  const brief = categories
    .map((c) => {
      const done = c.items.filter((i) => i.status === 'Confirmed')
      const open = c.items.filter((i) => i.status === 'Unclear')
      const lines = [
        ...done.map((i) => `- ${i.title}`),
        ...open.map((i) => `- ${TBC} (client wrote: "${i.quote}")`),
      ]
      return `${c.title}\n${lines.join('\n') || `- ${TBC}`}`
    })
    .join('\n\n')

  const checklist =
    categories
      .filter((c) => c.id === 'deliverables' || c.id === 'features')
      .flatMap((c) => c.items.filter((i) => i.status === 'Confirmed'))
      .map((i) => `[ ] ${i.title}`)
      .join('\n') || TBC

  // Unclear first, then Missing
  const questions = ['Unclear', 'Missing']
    .flatMap((s) => categories.flatMap((c) => c.items.filter((i) => i.status === s)))
    .map((i, n) => `${n + 1}. ${i.question}`)
    .join('\n')

  return { brief, checklist, questions }
}

const SECTIONS = [
  ['brief', 'Editable brief', 14],
  ['checklist', 'Deliverables checklist', 5],
  ['questions', 'Questions for the client', 10],
]

export default function BriefPanel({ categories, drafts, onChange, isOutdated, changes, onReply }) {
  const [reply, setReply] = useState('')
  const values = drafts || buildDrafts(categories)
  const [copied, setCopied] = useState('')

  const copy = async (key) => {
    try {
      await navigator.clipboard.writeText(values[key])
      setCopied(key)
    } catch {
      setCopied('failed')
    }
  }

  return (
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
      {isOutdated && (
        <p role="status" className="text-sm text-amber-800">
          The request changed. Review again to update this brief.
        </p>
      )}
      {changes && (
        <div role="status" className="rounded-lg bg-slate-50 p-3 text-sm">
          <p className="font-bold">Changes after the client reply</p>
          {changes.length ? (
            <ul className="list-disc pl-5">{changes.map((c) => <li key={c}>{c}</li>)}</ul>
          ) : (
            <p>No status counts changed.</p>
          )}
        </div>
      )}
      {SECTIONS.map(([key, label, rows]) => (
        <div key={key}>
          <div className="mb-1 flex items-center justify-between gap-2">
            <label htmlFor={key} className="font-bold">{label}</label>
            <button
              type="button"
              onClick={() => copy(key)}
              className="cursor-pointer rounded-lg border border-slate-300 px-3 py-1 text-sm font-semibold hover:bg-slate-50"
            >
              {copied === key ? 'Copied' : 'Copy'}
            </button>
          </div>
          <textarea
            id={key}
            rows={rows}
            value={values[key]}
            onChange={(e) => {
              setCopied('')
              onChange({ ...values, [key]: e.target.value })
            }}
            className="w-full rounded-lg border border-slate-300 p-3 text-sm leading-6"
          />
        </div>
      ))}
      <div>
        <label htmlFor="reply" className="font-bold">Client reply</label>
        <p className="mb-1 text-sm text-slate-600">
          Updating rebuilds the brief and replaces your edits, so copy them first. Text is sent to an AI service.
        </p>
        <textarea
          id="reply"
          rows={3}
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="Paste the client's answers here"
          className="w-full rounded-lg border border-slate-300 p-3 text-sm"
        />
        <button
          type="button"
          disabled={!reply.trim()}
          onClick={() => onReply(reply.trim())}
          className="mt-2 cursor-pointer rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-45"
        >
          Update brief
        </button>
      </div>
      {copied === 'failed' && (
        <p role="alert" className="text-sm text-rose-800">Copy failed. Select the text and press Ctrl+C.</p>
      )}
    </section>
  )
}
