import type { HTMLAttributes } from 'react'
import { classMerger } from '@utils/classMerger'

/**
 * Spinner component provides a visual indication of loading or processing state.
 * @param props - The HTML attributes for the div element, including className for styling.
 * @returns JSX.Element representing a spinning loader with accessibility features.
 */
export const Spinner = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={classMerger(
      'animate-spin rounded-full border-4 border-primary-bg border-t-transparent size-8',
      className,
    )}
    role="status"
    aria-live="polite"
    {...props}
  >
    <span className="sr-only">Loading...</span>
  </div>
)
