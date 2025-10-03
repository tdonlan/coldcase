import React, { useEffect, useState } from 'react'

const STORAGE_KEY = 'coldcase:counter'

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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(count))
    } catch {
      // ignore storage errors
    }
  }, [count])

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
            <>
              <div className="photo-strip" aria-label="Evidence photographs">
                <div className="photo" />
                <div className="photo" />
                <div className="photo" />
              </div>
            </>
          )}

          {activeTab === 'Map' && (
            <p>City map view is under construction. Mark locations and paths here.</p>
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


