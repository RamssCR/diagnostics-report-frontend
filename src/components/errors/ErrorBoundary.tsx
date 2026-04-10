import { Component, type ReactNode } from 'react'
import { X } from 'lucide-react'

/**
 * A simple error page component that displays a user-friendly message
 * when an error occurs in the application. This component is used as
 * a fallback UI in the ErrorBoundary component.
 * @returns A JSX element representing the error page.
 */
const ErrorPage = () => (
  <div className="flex flex-col items-center justify-center h-screen px-9">
    <X className="size-16 p-4 rounded-full bg-error/10 text-error mb-4" />
    <h1 className="text-2xl font-semibold mb-2 text-center">
      Something went wrong.
    </h1>
    <p className="text-muted-fg/80 text-center">
      Please try refreshing the page or contact support if the problem persists.
    </p>
  </div>
)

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
  state = { hasError: false }

  /**
   * Updates the state to indicate an error has occurred.
   * @returns An object with hasError set to true.
   */
  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return <ErrorPage />
    return this.props.children
  }
}
