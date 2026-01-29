const API_BASE = '/api'

export interface HealthResponse {
  status: string
}

export interface GreetingResponse {
  message: string
  name: string
  id: number
}

async function checkHealth(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE}/health`)
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`)
  }
  return response.json()
}

async function postGreeting(name: string): Promise<GreetingResponse> {
  const response = await fetch(`${API_BASE}/greetings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name }),
  })
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`)
  }
  return response.json()
}

export const api = {
  checkHealth,
  postGreeting,
}
