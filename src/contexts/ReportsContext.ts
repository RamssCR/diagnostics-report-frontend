import type { Report } from '@schemas/reports'
import { createContext } from 'react'

export type ReportsContextType = {
  reports: Report[]
  addReport: (file: File) => Promise<void>
  filterByName: (name: string) => void
  counter: number
  loading: boolean
}

export const ReportsContext = createContext<ReportsContextType | null>(null)
