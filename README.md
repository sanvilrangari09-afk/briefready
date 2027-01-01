# BriefReady (team EcoByte, solo: Sanvil Rangari)
Paste a client request and get a reviewable brief. Items are labelled Confirmed, Unclear or Missing, with quotes checked in code.

## Features
Quote verification, editable brief, checklist, client questions, copy, client reply update, Hinglish requests.

## Run
`npm install`, create `.env` with GEMINI_API_KEY, GEMINI_MODEL, GROQ_API_KEY, GROQ_MODEL, then `npm run dev`.

## Architecture
React + Vite + Tailwind. `api/analyze.js` (serverless) calls Gemini and falls back to Groq. Drafts stay in browser localStorage.

## Privacy and limitations
Request text is sent to Google Gemini or Groq, so remove private details. AI output can be wrong; review it. A matching quote does not prove the meaning is right. Free tier limits and timeouts apply, especially for long text. Updating from a client reply replaces manual edits. No user testing yet.

## AI assistance
Built with AI coding tools (Claude, Antigravity).

## Roadmap
Question templates, Marathi, version history, PDF export.
