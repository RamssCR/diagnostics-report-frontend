import type { HTMLAttributes } from 'react'
import { classMerger } from '@utils/classMerger'

/**
 * A skeleton component that can be used to display a loading state for any component.
 * @param props - The props for the skeleton component, which can include any HTML attributes for a div element.
 * @returns A React component that renders a skeleton loading state.
 */
export const Skeleton = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={classMerger('bg-muted/40 animate-pulse rounded-md', className)}
    role="status"
    aria-live="polite"
    aria-busy="true"
    {...props}
  />
)
