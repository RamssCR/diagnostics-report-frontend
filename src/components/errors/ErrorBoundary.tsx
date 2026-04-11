import { Component, type ReactNode } from 'react'
import { Button } from '@components/ui/Button'
import { X } from 'lucide-react'

/**
 * A React error boundary component that catches JavaScript errors
 * anywhere in its child component tree, logs those errors,
 * and displays a fallback UI instead of the component tree that crashed.
 * @description
 * Since React 19 does not provide a built-in API for functional
 * components to act as error boundaries, we implement this class-based
 * component to handle errors gracefully.
 */
export class ErrorBoundary extends Component<{ children: ReactNode }> {
  state = { hasError: false, error: undefined } as {
    hasError: boolean
    error?: Error
  }

  /**
   * Updates the state to indicate an error has occurred.
   * @returns An object with hasError set to true.
   */
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  /**
   * Retries rendering the child components by resetting the error state.
   * This allows the user to attempt to recover from the error without
   * needing to refresh the entire page.
   */
  handleRetry = () => {
    this.setState({ hasError: false, error: undefined })
  }

  render() {
    if (this.state.hasError)
      return (
        <div className="flex flex-col items-center justify-center h-screen px-9">
          <X className="size-16 p-4 rounded-full bg-error/10 text-error mb-4" />
          <h1 className="text-2xl font-semibold mb-2 text-center">
            Something went wrong.
          </h1>
          <p className="text-muted-fg/80 text-center">
            Please try refreshing the page or contact support if the problem
            persists.
          </p>
          {import.meta.env.DEV && (
            <span className="mt-4 p-4 bg-error/10 rounded text-sm text-error text-center w-full max-w-xl font-mono">
              {this.state.error?.message}
            </span>
          )}
          <Button onClick={this.handleRetry} className="mt-6 px-6">
            Retry
          </Button>
        </div>
      )
    return this.props.children
  }
}
