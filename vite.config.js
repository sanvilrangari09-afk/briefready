import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import analyzeHandler, { redactSecrets } from './api/analyze.js'

const SERVER_ENV_KEYS = ['GEMINI_API_KEY', 'GEMINI_MODEL', 'GROQ_API_KEY', 'GROQ_MODEL']
const SHELL_ENV_KEYS = new Set(
  SERVER_ENV_KEYS.filter((key) => Boolean(process.env[key]?.trim())),
)

function loadServerEnv(mode) {
  // Load .env / .env.local strictly on the Node.js dev server side.
  // Non-VITE_ variables are never exposed to the browser bundle.
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of SERVER_ENV_KEYS) {
    if (!SHELL_ENV_KEYS.has(key) && env[key]) {
      process.env[key] = env[key]
    }
  }
}

function localApiPlugin(mode) {
  return {
    name: 'briefready-local-api',
    apply: 'serve',
    configureServer(server) {
      loadServerEnv(mode)
      console.log(
        `[briefready] /api/analyze ready (GEMINI_API_KEY: ${process.env.GEMINI_API_KEY?.trim() ? 'set' : 'MISSING'}, GEMINI_MODEL: ${process.env.GEMINI_MODEL?.trim() || 'MISSING'}, GROQ_API_KEY: ${process.env.GROQ_API_KEY?.trim() ? 'set' : 'MISSING'}, GROQ_MODEL: ${process.env.GROQ_MODEL?.trim() || 'MISSING'})`,
      )

      server.middlewares.use('/api/analyze', async (req, res) => {
        // Re-read .env on request if not overridden in the shell so edits apply immediately.
        loadServerEnv(mode)

        if (typeof res.status !== 'function') {
          res.status = (code) => {
            res.statusCode = code
            return res
          }
        }
        if (typeof res.json !== 'function') {
          res.json = (payload) => {
            if (!res.getHeader('Content-Type')) {
              res.setHeader('Content-Type', 'application/json; charset=utf-8')
            }
            res.end(JSON.stringify(payload))
          }
        }

        try {
          await analyzeHandler(req, res)
        } catch (err) {
          const safeMsg = redactSecrets(err?.message || String(err), [
            process.env.GEMINI_API_KEY?.trim(),
            process.env.GROQ_API_KEY?.trim(),
          ])
          console.error(`[briefready] /api/analyze unhandled error: ${safeMsg}`)
          if (!res.writableEnded) {
            res.status(500).json({ error: 'Local API handler failed unexpectedly.' })
          }
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localApiPlugin(mode)],
}))
