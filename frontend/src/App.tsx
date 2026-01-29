import { useEffect, useState } from 'react'
import { checkHealth } from './services/api'

function App() {
  const [status, setStatus] = useState<string>('checking...')

  useEffect(() => {
    checkHealth()
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('error - is backend running?'))
  }, [])

  return (
    <main>
      <h1>Webapp</h1>
      <p>
        Backend status: <code>{status}</code>
      </p>
    </main>
  )
}

export default App
