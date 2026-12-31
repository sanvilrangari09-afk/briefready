import { VAGUE_TERMS } from '../data/sampleBrief.js'

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// Build a single regex matching any configured vague word or phrase (whole-word boundaries).
const SORTED_TERMS = [...VAGUE_TERMS].sort((a, b) => b.term.length - a.term.length)
const VAGUE_REGEX = new RegExp(
  `\\b(${SORTED_TERMS.map((item) => escapeRegExp(item.term)).join('|')})\\b`,
  'gi',
)

const REASON_MAP = new Map(
  VAGUE_TERMS.map((item) => [item.term.toLowerCase(), item]),
)

/**
 * Finds all vague words present in the pasted text along with occurrence counts.
 */
export function findVagueWords(text) {
  if (!text || !text.trim()) return []

  const counts = new Map()
  const matches = text.matchAll(VAGUE_REGEX)

  for (const match of matches) {
    const raw = match[0]
    const key = raw.toLowerCase()
    const entry = REASON_MAP.get(key)
    if (!entry) continue

    const existing = counts.get(key)
    if (existing) {
      existing.count += 1
    } else {
      counts.set(key, {
        key,
        term: entry.term,
        matchedText: raw,
        reason: entry.reason,
        count: 1,
      })
    }
  }

  return Array.from(counts.values())
}

/**
 * Splits a plain text chunk into segments of normal text and vague-word matches.
 */
export function splitByVagueWords(text) {
  if (!text) return []

  const parts = []
  let lastIndex = 0

  for (const match of text.matchAll(VAGUE_REGEX)) {
    const start = match.index ?? 0
    const end = start + match[0].length
    const entry = REASON_MAP.get(match[0].toLowerCase())

    if (start > lastIndex) {
      parts.push({ type: 'text', value: text.slice(lastIndex, start) })
    }

    parts.push({
      type: 'vague',
      value: match[0],
      reason: entry ? entry.reason : 'Vague term — clarify with the client.',
    })

    lastIndex = end
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', value: text.slice(lastIndex) })
  }

  return parts
}

/**
 * Splits the full request into chunks around an optional active quote
 * so we can highlight both the selected quote AND vague words inside it.
 */
export function splitByActiveQuote(text, activeQuote) {
  if (!text) return []
  if (!activeQuote || !activeQuote.trim()) {
    return [{ type: 'normal', text }]
  }

  const index = text.indexOf(activeQuote)
  if (index === -1) {
    return [{ type: 'normal', text }]
  }

  const segments = []
  if (index > 0) {
    segments.push({ type: 'normal', text: text.slice(0, index) })
  }
  segments.push({
    type: 'quote',
    text: text.slice(index, index + activeQuote.length),
  })
  if (index + activeQuote.length < text.length) {
    segments.push({
      type: 'normal',
      text: text.slice(index + activeQuote.length),
    })
  }
  return segments
}
