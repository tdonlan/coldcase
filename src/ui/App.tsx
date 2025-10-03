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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(count))
    } catch {
      // ignore storage errors
    }
  }, [count])

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0b1020',
      color: '#e6e9ef',
      fontFamily: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ marginBottom: 16, letterSpacing: 1 }}>Cold Case</h1>
        <div style={{ fontSize: 14, opacity: 0.8, marginBottom: 12 }}>Clues found: {count}</div>
        <button
          onClick={() => setCount((c) => c + 1)}
          style={{
            background: '#2b59c3',
            color: '#fff',
            border: 'none',
            padding: '10px 16px',
            borderRadius: 8,
            cursor: 'pointer',
            fontWeight: 600,
            boxShadow: '0 2px 8px rgba(0,0,0,0.25)'
          }}
        >
          Add Clue
        </button>
        <button
          onClick={() => setCount(0)}
          style={{
            background: '#3a3f58',
            color: '#fff',
            border: 'none',
            padding: '10px 16px',
            borderRadius: 8,
            cursor: 'pointer',
            fontWeight: 600,
            marginLeft: 10,
            boxShadow: '0 2px 8px rgba(0,0,0,0.25)'
          }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}


