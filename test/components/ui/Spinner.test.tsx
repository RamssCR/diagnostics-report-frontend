import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Spinner } from '@components/ui/Spinner'

describe('Spinner Component', () => {
  test('renders the spinner with correct classes', () => {
    render(<Spinner />)

    const spinnerElement = screen.getByRole('status')
    expect(spinnerElement).toBeDefined()
    expect(spinnerElement.className).toContain('animate-spin')
  })

  test('has appropriate accessibility attributes', () => {
    render(<Spinner />)

    const spinnerElement = screen.getByRole('status')
    expect(spinnerElement.getAttribute('aria-live')).toBe('polite')
  })
})
