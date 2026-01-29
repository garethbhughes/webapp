import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import App from '../App'

// Mock the API module
vi.mock('../services/api', () => ({
  checkHealth: vi.fn(() => Promise.resolve({ status: 'ok' })),
}))

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the app title', () => {
    render(<App />)
    expect(screen.getByText('Webapp')).toBeInTheDocument()
  })

  it('shows backend status', async () => {
    render(<App />)
    expect(await screen.findByText('ok')).toBeInTheDocument()
  })
})
