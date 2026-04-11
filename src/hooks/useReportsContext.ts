import {
  ReportsContext,
  type ReportsContextType,
} from '@contexts/ReportsContext'
import { use } from 'react'

/**
 * Custom hook to access the reports context.
 * @returns The reports context value, which includes the list of reports.
 */
export const useReportsContext = (): ReportsContextType => {
  const context = use(ReportsContext)
  if (!context)
    throw new Error('useReportsContext must be used within a ReportsProvider')
  return context
}
