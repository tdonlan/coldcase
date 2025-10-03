import React, { useEffect, useState } from 'react'

const STORAGE_KEY = 'coldcase:counter'
const LOCATION_KEY = 'coldcase:location'

const LOCATION_DESCRIPTIONS: Record<string, string> = {
  'Old Farmhouse': 'Abandoned property on the outskirts. Windows boarded. Reports of lights at night.',
  'Cemetary': 'Old cemetery with weathered headstones. Groundskeeper reports recent disturbances.',
  'Couty Jail': 'Local detention facility. Access restricted; visitor logs available by request.',
  'Quary': 'Flooded rock quarry. Steep cliffs, limited access points, rumors of midnight activity.'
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
                onSubmit={(e) => { e.preventDefault(); setEntryText("") }}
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
            <p>Scratchpad for suspects, timelines, and connections.</p>
          )}

          {activeTab === 'System' && (
            <>
              <p>System controls</p>
              <p>Clues found: {count}</p>
              <div className="controls">
                <button className="btn" onClick={() => setCount((c) => c + 1)}>Add Clue</button>
                <button className="btn" onClick={() => setCount(0)}>Reset</button>
              </div>
            </>
          )}

          <div className="footer-note">Property of the Bureau. Unauthorized duplication prohibited.</div>
        </div>
      </div>
    </div>
  )
}


