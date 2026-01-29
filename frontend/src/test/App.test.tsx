import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('App', () => {
  it('renders the navigation', () => {
    render(<App />)
    expect(screen.getByText('Webapp')).toBeInTheDocument()
  })

  it('renders the welcome page by default', () => {
    render(<App />)
    expect(screen.getByText('Welcome to Webapp')).toBeInTheDocument()
  })

  it('has navigation links', () => {
    render(<App />)
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Greeting')).toBeInTheDocument()
  })
})
