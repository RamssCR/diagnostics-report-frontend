import { AlertCircle, X } from 'lucide-react'
import { Skeleton } from '@components/ui/Skeleton'

/**
 * Fallback component to display when there are no reports available.
 * @returns A React component that renders a message indicating that there are no reports.
 */
export const NoReports = () => (
  <section
    className="w-full min-h-[60vh] flex flex-col items-center justify-center gap-4"
    aria-labelledby="no-reports-title-id"
    aria-describedby="no-reports-description-id"
  >
    <div className="bg-fg/5 size-16 rounded-full flex items-center justify-center">
      <AlertCircle className="size-8 text-muted" />
    </div>
    <div className="flex flex-col items-center">
      <h3 id="no-reports-title-id" className="text-fg/90 text-xl font-medium">
        No reports available
      </h3>
      <p id="no-reports-description-id" className="text-muted-fg/65">
        Please upload a report to get started.
      </p>
    </div>
  </section>
)

/**
 * Fallback component to display when there is an error loading the reports.
 * @returns A React component that renders a message indicating that there was an error loading the reports.
 */
export const ErrorReports = () => (
  <section
    className="w-full min-h-[60vh] flex flex-col items-center justify-center gap-4"
    aria-labelledby="error-reports-title-id"
    aria-describedby="error-reports-description-id"
  >
    <div className="bg-error/5 size-16 rounded-full flex items-center justify-center">
      <X className="size-8 text-error" />
    </div>
    <div className="flex flex-col items-center">
      <h3
        id="error-reports-title-id"
        className="text-fg/90 text-xl font-medium"
      >
        Error loading reports
      </h3>
      <p id="error-reports-description-id" className="text-muted-fg/65">
        An error occurred while fetching the reports. Please try again later.
      </p>
    </div>
  </section>
)

/**
 * Fallback component to display while the reports are loading.
 * @returns A React component that renders a loading state for the reports.
 */
export const LoadingReports = () => (
  <section className="w-full flex flex-col items-center justify-center gap-4 mt-4 mb-8">
    {Array.from({ length: 5 }).map(() => (
      <Skeleton
        key={crypto.randomUUID()}
        className="w-full h-16 rounded-md"
        role="presentation"
      />
    ))}
  </section>
)
