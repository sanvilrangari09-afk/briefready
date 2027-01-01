// Sample client request text and vague-word dictionary.
// "Load sample" only fills the input box — real analysis comes from /api/analyze.

export const SAMPLE_REQUEST_TEXT = `Hi, we need a modern website for our bakery. It should have a Home page, a Menu page and a contact form. Maybe online cake orders too. We will share photos later. Please launch ASAP.`

// Dictionary of vague words/phrases to flag inside client requests.
export const VAGUE_TERMS = [
  { term: 'jaldi', reason: 'No real deadline; ask for a calendar date.' },
  { term: 'accha', reason: 'Subjective; ask for an example they like.' },
  { term: 'thoda', reason: 'Unclear amount; ask for an exact number.' },
  { term: 'baad mein', reason: 'Unscheduled; ask for a date.' },
  {
    term: 'modern',
    reason: 'Means different things to different people; ask for 2–3 reference sites.',
  },
  {
    term: 'clean',
    reason: 'Subjective visual style; define spacing, colors, and typography references.',
  },
  {
    term: 'simple',
    reason: 'Often hides missing details; confirm exact number of steps and fields.',
  },
  {
    term: 'user-friendly',
    reason: 'Hard to test as written; list concrete usability goals (e.g. mobile menu in 2 taps).',
  },
  {
    term: 'ASAP',
    reason: 'No real deadline; ask for a calendar date and milestone schedule.',
  },
  {
    term: 'soon',
    reason: 'Open-ended timeframe; confirm the exact event or launch date.',
  },
  {
    term: 'fast',
    reason: 'Could mean quick delivery time or page load speed; define which one with a target.',
  },
  {
    term: 'nice',
    reason: 'Subjective tone or quality word; ask for voice/tone or visual examples.',
  },
  {
    term: 'maybe',
    reason: 'Signals undecided scope; confirm whether this item is in v1 or out of scope.',
  },
  {
    term: 'if possible',
    reason: 'Soft constraint; clarify whether this is a strict limit or a flexible goal.',
  },
  {
    term: 'later',
    reason: 'Unscheduled dependency; confirm the handover date so timelines do not slip.',
  },
  {
    term: 'a few',
    reason: 'Unbounded quantity; ask for an exact count (e.g. 12 product photos).',
  },
  {
    term: 'basic',
    reason: 'Often hides expected features; list exact fields or behaviors included.',
  },
  {
    term: 'around',
    reason: 'Approximate figure; confirm acceptable minimum/maximum range.',
  },
]
