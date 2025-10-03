import React, { useEffect, useState } from 'react'

const STORAGE_KEY = 'coldcase:counter'
const LOCATION_KEY = 'coldcase:location'
const NOTES_KEY = 'coldcase:notes'
const CHECKPOINTS_KEY = 'coldcase:checkpoints'

const LOCATION_DESCRIPTIONS: Record<string, string> = {
  'Old Farmhouse': 'Abandoned property on the outskirts. Windows boarded. Reports of lights at night.',
  'Cemetary': 'Old cemetery with weathered headstones. Groundskeeper reports recent disturbances.',
  'Couty Jail': 'Local detention facility. Access restricted; visitor logs available by request.',
  'Quary': 'Flooded rock quarry. Steep cliffs, limited access points, rumors of midnight activity.'
}

type InvestigationStep = {
  step: number
  location: string
  keyword: string
  notes: string
}

const INVESTIGATION_STEPS: InvestigationStep[] = [
  { step: 1, location: 'cemetary', keyword: 'grave', notes: 'you find an old horshoe' },
  { step: 2, location: 'old farmhouse', keyword: 'cellar', notes: 'in the cellar, you find a moldy old journal.  it has records of shipments of stone, and talks about a hidden tunnel' },
  { step: 3, location: 'quary', keyword: 'tunnel', notes: 'You find a hidden tunnel that has been burried beneath rubble.  inside are the remains of the bandits, with their stolen money. Mystery solved.' },
]

function normalize(value: string | null | undefined): string {
  return (value ?? '').toLowerCase().trim()
}

function loadInitialCount(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return 0
    const parsed = Number(JSON.parse(raw))
    return Number.isFinite(parsed) ? parsed : 0
  } catch {
    return 0
  }
}

export function App(): JSX.Element {
  const [count, setCount] = useState<number>(() => loadInitialCount())
  const [activeTab, setActiveTab] = useState<'Investigate' | 'Map' | 'Notes' | 'System'>('Investigate')
  const [location, setLocation] = useState<string | null>(() => {
    try {
      const raw = localStorage.getItem(LOCATION_KEY)
      return raw ? String(JSON.parse(raw)) : null
    } catch {
      return null
    }
  })
  const [entryText, setEntryText] = useState<string>("")
  const [showClueToast, setShowClueToast] = useState<boolean>(false)
  const [failureMessage, setFailureMessage] = useState<string>("")
  const [notes, setNotes] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(NOTES_KEY)
      return raw ? (JSON.parse(raw) as string[]) : []
    } catch {
      return []
    }
  })
  const [checkpoints, setCheckpoints] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(CHECKPOINTS_KEY)
      return raw ? (JSON.parse(raw) as number[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(count))
    } catch {
      // ignore storage errors
    }
  }, [count])

  useEffect(() => {
    try {
      if (location == null) {
        localStorage.removeItem(LOCATION_KEY)
      } else {
        localStorage.setItem(LOCATION_KEY, JSON.stringify(location))
      }
    } catch {
      // ignore storage errors
    }
  }, [location])

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes))
    } catch {
      // ignore storage errors
    }
  }, [notes])

  useEffect(() => {
    try {
      localStorage.setItem(CHECKPOINTS_KEY, JSON.stringify(checkpoints))
    } catch {
      // ignore storage errors
    }
  }, [checkpoints])

  return (
    <div className="desk">
      <div className="folder">
        <div className="folder-tab-label typewritten">Case File</div>
        <div className="folder-header">
          <div className="tabs">
            {(['Investigate','Map','Notes','System'] as const).map((tab) => (
              <button
                key={tab}
                className={`tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="paper typewritten">
          <h1 className="case-title">Cold Case<span className="badge">OPEN</span></h1>
          <p className="subtitle">Federal Bureau of Investigation — Special Case Unit</p>

          {activeTab === 'Investigate' && (
            <div className="investigate">
              <div>
                <div className="label">Location</div>
                <div className="value">{location ?? '—'}</div>
              </div>
              <div>
                <div className="label">Description</div>
                <div className="value">
                  {location ? (LOCATION_DESCRIPTIONS[location] ?? 'No description available.') : 'Select a location on the Map tab.'}
                </div>
              </div>
              <div>
                <div className="label">Photograph</div>
                <div className="photo-large" />
              </div>
              <form
                className="entry-bar"
                onSubmit={(e) => {
                  e.preventDefault()
                  const currentLoc = normalize(location)
                  const text = normalize(entryText)
                  const matched = INVESTIGATION_STEPS.find((s) => normalize(s.location) === currentLoc && text.includes(normalize(s.keyword)))
                  const nextRequired = (checkpoints.length ? Math.max(...checkpoints) + 1 : 1)
                  if (matched && matched.step === nextRequired && !checkpoints.includes(matched.step)) {
                    setNotes((prev) => [...prev, matched.notes])
                    setCheckpoints((prev) => [...prev, matched.step])
                    setShowClueToast(true)
                    setFailureMessage("")
                    window.setTimeout(() => setShowClueToast(false), 1500)
                  } else {
                    setFailureMessage('you found nothing.')
                    window.setTimeout(() => setFailureMessage("") , 2000)
                  }
                  setEntryText("")
                }}
              >
                <input
                  className="entry-input"
                  type="text"
                  placeholder="Type observations or notes…"
                  value={entryText}
                  onChange={(e) => setEntryText(e.target.value)}
                />
                <button className="btn" type="submit">Add</button>
              </form>
              {showClueToast && (
                <div className="toast" role="status" aria-live="polite">Clue Found!</div>
              )}
              {failureMessage && (
                <div className="hint" aria-live="polite">{failureMessage}</div>
              )}
            </div>
          )}

          {activeTab === 'Map' && (
            <div className="map">
              <div className="map-grid" />
              <button className={`poi ${location === 'Old Farmhouse' ? 'selected' : ''}`} style={{ left: '12%', top: '18%' }} onClick={() => setLocation('Old Farmhouse')}>
                Old Farmhouse
              </button>
              <button className={`poi ${location === 'Cemetary' ? 'selected' : ''}`} style={{ left: '68%', top: '24%' }} onClick={() => setLocation('Cemetary')}>
                Cemetary
              </button>
              <button className={`poi ${location === 'Couty Jail' ? 'selected' : ''}`} style={{ left: '28%', top: '68%' }} onClick={() => setLocation('Couty Jail')}>
                Couty Jail
              </button>
              <button className={`poi ${location === 'Quary' ? 'selected' : ''}`} style={{ left: '74%', top: '72%' }} onClick={() => setLocation('Quary')}>
                Quary
              </button>
            </div>
          )}

          {activeTab === 'Notes' && (
            <div>
              {notes.length === 0 ? (
                <p>No notes yet. Enter keywords on the Investigate tab to uncover clues.</p>
              ) : (
                <ul>
                  {notes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {activeTab === 'System' && (
            <>
              <p>System controls</p>
              <p>Clues found: {count}</p>
              <div className="controls">
                <button className="btn" onClick={() => setCount((c) => c + 1)}>Add Clue</button>
                <button className="btn" onClick={() => { setCount(0); setNotes([]); setCheckpoints([]); }}>Reset</button>
              </div>
            </>
          )}

          <div className="footer-note">Property of the Bureau. Unauthorized duplication prohibited.</div>
        </div>
      </div>
    </div>
  )
}


