// Shared constants imported by both the frontend and api/analyze.js.
// Keep this file pure JavaScript with no browser or Node-only imports.

export const MAX_INPUT_LENGTH = 15000

export const VALID_STATUSES = ['Confirmed', 'Unclear', 'Missing']

export const BRIEF_CATEGORIES = [
  {
    id: 'deliverables',
    title: 'Deliverables',
    description: 'Exact final outputs the client expects to receive.',
  },
  {
    id: 'features',
    title: 'Features',
    description: 'Interactive flows and functionality the site must support.',
  },
  {
    id: 'constraints',
    title: 'Constraints',
    description: 'Budget, technical limits, style rules, or non-negotiables.',
  },
  {
    id: 'dates',
    title: 'Dates',
    description: 'Deadlines, milestones, review windows, and launch date.',
  },
  {
    id: 'responsibilities',
    title: 'Responsibilities',
    description: 'Who owns assets, copywriting, approvals, and maintenance.',
  },
  {
    id: 'pages',
    title: 'Pages',
    description: 'Specific screens and routes included in the website.',
  },
  {
    id: 'content',
    title: 'Content',
    description: 'Photos, logo, copy, menus, and legal text needed to launch.',
  },
  {
    id: 'definitionOfDone',
    title: 'Definition of Done',
    description: 'Clear acceptance criteria that confirm the project is complete.',
  },
]
