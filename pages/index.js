import { useEffect, useState } from 'react'

export default function Home() {
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  async function fetchStatus() {
    try {
      const res = await fetch('/api/status')
      const data = await res.json()
      setStatus(data)
    } catch (err) {
      console.error(err)
      setStatus({ error: 'Failed to fetch' })
    }
  }

  async function toggleLoad(which) {
    setLoading(true)
    try {
      const res = await fetch('/api/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ load: which })
      })
      const data = await res.json()
      setStatus(data)
    } catch (err) {
      console.error(err)
      setStatus({ error: 'Toggle failed' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchStatus() }, [])

  return (
    <div className="container">
      <div className="card">
        <h1>ESP32 Power Tracker — Example Frontend</h1>
        <p>This demo shows safe, Vercel-friendly API routes.</p>

        <div style={{marginTop:12}}>
          <strong>Status:</strong>
          <pre>{status ? JSON.stringify(status, null, 2) : 'Loading...'}</pre>
        </div>

        <div className="row">
          <button onClick={() => fetchStatus()} disabled={loading}>Refresh</button>
          <button onClick={() => toggleLoad('light1')} disabled={loading}>Toggle Light 1</button>
          <button onClick={() => toggleLoad('fan')} disabled={loading}>Toggle Fan</button>
        </div>
      </div>
    </div>
  )
}
