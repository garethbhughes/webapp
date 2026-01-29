import { useState } from 'react'
import { api } from '../services/api'

export function Greeting() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    setLoading(true)
    setError(null)

    try {
      const response = await api.postGreeting(name.trim())
      setGreeting(response.message)
    } catch (err) {
      setError('Failed to get greeting. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page greeting-page">
      <h1>Hello World</h1>
      <p>Enter your name to receive a personalized greeting from the server.</p>

      <form onSubmit={handleSubmit} className="greeting-form">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          disabled={loading}
        />
        <button type="submit" disabled={loading || !name.trim()}>
          {loading ? 'Sending...' : 'Get Greeting'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {greeting && (
        <div className="greeting-response">
          <h2>{greeting}</h2>
        </div>
      )}
    </div>
  )
}
