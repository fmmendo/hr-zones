import { useEffect, useState } from 'react'
import { METRICS } from './metrics'
import { methods } from './methods'
import { ZonesTable } from './ZonesTable'
import type { InputValues } from './types'
import { parsePace } from './format'

type Theme = 'light' | 'dark'

function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const STORAGE_KEY = 'hr-zones'

interface SavedState {
  profile?: Record<string, string>
  methodId?: string
  theme?: Theme
}

function loadState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as SavedState) : {}
  } catch {
    return {}
  }
}

const saved = loadState()

function App() {
  const [theme, setTheme] = useState<Theme>(() => saved.theme ?? getSystemTheme())
  const [methodId, setMethodId] = useState(() =>
    methods.find((m) => m.id === saved.methodId) ? saved.methodId! : methods[0].id,
  )
  const [profile, setProfile] = useState<Record<string, string>>(() => saved.profile ?? {})

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, methodId, theme }))
  }, [profile, methodId, theme])

  const method = methods.find((m) => m.id === methodId)!

  function setValue(key: string, raw: string) {
    setProfile((prev) => ({ ...prev, [key]: raw }))
  }

  // Collect valid numeric metrics from the shared profile.
  const numeric: InputValues = {}
  for (const m of METRICS) {
    const raw = profile[m.key] ?? ''
    const n = m.kind === 'pace' ? parsePace(raw) : Number(raw)
    if (raw !== '' && !Number.isNaN(n)) {
      numeric[m.key] = n
    }
  }

  // The selected method is "ready" only if all its required metrics are present.
  const missing = method.requires.filter((key) => numeric[key] === undefined)
  const zones = missing.length === 0 ? method.compute(numeric) : null

  return (
    <main className="mx-auto max-w-2xl p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-purple-600 dark:text-purple-400">
          HR Zones
        </h1>
        <button
          type="button"
          onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          className="rounded border border-gray-300 px-3 py-1 text-sm dark:border-gray-600"
        >
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>

      {/* Shared athlete profile */}
      <div className="mt-6 space-y-4">
        {METRICS.map((m) => {
          const raw = profile[m.key] ?? ''
          const n = m.kind === 'pace' ? parsePace(raw) : Number(raw)
          const outOfRange =
            raw !== '' &&
            !Number.isNaN(n) &&
            ((m.min !== undefined && n < m.min) ||
              (m.max !== undefined && n > m.max))

          return (
            <label key={m.key} className="block">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                {m.label} ({m.unit})
              </span>
              <input
                type={m.kind === 'pace' ? 'text' : 'number'}
                inputMode={m.kind === 'pace' ? 'text' : 'numeric'}
                placeholder={m.kind === 'pace' ? 'm:ss' : undefined}
                value={raw}
                min={m.min}
                max={m.max}
                onChange={(e) => setValue(m.key, e.target.value)}
                className={`mt-1 block w-full rounded border bg-white p-2 dark:bg-gray-800 ${outOfRange
                    ? 'border-red-400 dark:border-red-500'
                    : 'border-gray-300 dark:border-gray-600'
                  }`}
              />
              {outOfRange ? (
                <p className="mt-1 text-xs text-red-500">
                  Expected {m.min}–{m.max} {m.unit}
                </p>
              ) : (
                m.help && (
                  <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                    {m.help}
                  </p>
                )
              )}
            </label>
          )
        })}
      </div>

      {/* Method picker */}
      <label className="mt-8 block">
        <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
          Method
        </span>
        <select
          className="mt-1 block w-full rounded border border-gray-300 bg-white p-2 dark:border-gray-600 dark:bg-gray-800"
          value={methodId}
          onChange={(e) => setMethodId(e.target.value)}
        >
          {methods.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </label>

      {/* Results, or a prompt for what's missing */}
      {zones ? (
        <ZonesTable zones={zones} />
      ) : (
        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
          Enter{' '}
          {missing
            .map((key) => METRICS.find((m) => m.key === key)?.label ?? key)
            .join(', ')}{' '}
          to see {method.name} zones.
        </p>
      )}
    </main>
  )
}

export default App