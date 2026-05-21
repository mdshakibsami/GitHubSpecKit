import React, { useEffect, useState } from 'react'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001'

export default function App() {
  const [url, setUrl] = useState('')
  const [subs, setSubs] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch(`${API_BASE}/api/subscriptions`)
      .then((r) => r.json())
      .then((data) => setSubs(data))
      .catch(() => setSubs([]))
  }, [])

  async function handleAdd(e) {
    e.preventDefault()
    if (!url || url.trim() === '') return
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/subscriptions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      })
      if (res.status === 201) {
        const created = await res.json()
        setSubs((s) => [...s, created])
        setUrl('')
      }
    } catch (err) {
      // MVP: no error UI required
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>MVP RSS Reader</h1>
      <form onSubmit={handleAdd}>
        <input
          placeholder="Paste feed URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{ width: '60%' }}
        />
        <button type="submit" disabled={loading} style={{ marginLeft: 8 }}>
          Add
        </button>
      </form>

      <h2 style={{ marginTop: 24 }}>Subscriptions</h2>
      {subs.length === 0 ? (
        <div>No subscriptions yet.</div>
      ) : (
        <ul>
          {subs.map((s) => (
            <li key={s.id}>
              <div>{s.url}</div>
              <small>{s.addedAt}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
