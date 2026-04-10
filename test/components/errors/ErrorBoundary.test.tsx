import { describe, expect, test, vi } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { ErrorBoundary } from '@components/errors/ErrorBoundary'

describe('ErrorBoundary', () => {
  test('renders fallback UI when an error is thrown', () => {
    const ThrowError = () => {
      throw new Error('Test error')
    }

    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>,
    )

    expect(screen.getByText('Something went wrong.')).toBeDefined()
    expect(screen.getByText(/Please try refreshing the page/)).toBeDefined()
    expect(screen.getByRole('button', { name: /Retry/i })).toBeDefined()
  })

  test('renders children when no error is thrown', () => {
    const ChildComponent = () => <div>Child Component</div>

    render(
      <ErrorBoundary>
        <ChildComponent />
      </ErrorBoundary>,
    )

    expect(screen.getByText('Child Component')).toBeDefined()
  })

  test('resets error state on retry', () => {
    const ThrowError = () => {
      throw new Error('Test error')
    }

    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>,
    )

    const retryButton = screen.getByRole('button', { name: /Retry/i })
    act(() => {
      fireEvent.click(retryButton)

      vi.waitFor(() => {
        expect(screen.queryByText('Something went wrong.')).toBeNull()
      })
    })
  })
})
