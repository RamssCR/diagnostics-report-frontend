import type { Report } from '@schemas/reports'
import { createContext } from 'react'

export type ReportsStateContextType = {
  reports: Report[]
  counter: number
  loading: boolean
}

export type ReportsActionsContextType = {
  addReport: (file: File) => Promise<void>
  filterByName: (name: string) => void
}

export const ReportsStateContext =
  createContext<ReportsStateContextType | null>(null)

export const ReportsActionsContext =
  createContext<ReportsActionsContextType | null>(null)
