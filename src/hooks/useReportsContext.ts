import {
  ReportsActionsContext,
  ReportsStateContext,
  type ReportsActionsContextType,
  type ReportsStateContextType,
} from '@contexts/ReportsContext'
import { use } from 'react'

/**
 * Custom hook to access reports state.
 * @returns The reports state context value.
 */
export const useReportsState = (): ReportsStateContextType => {
  const context = use(ReportsStateContext)
  if (!context)
    throw new Error('useReportsState must be used within a ReportsProvider')
  return context
}

/**
 * Custom hook to access reports actions.
 * @returns The reports actions context value.
 */
export const useReportsActions = (): ReportsActionsContextType => {
  const context = use(ReportsActionsContext)
  if (!context)
    throw new Error('useReportsActions must be used within a ReportsProvider')
  return context
}
