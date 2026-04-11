import { type ReactNode, useMemo, useState } from 'react'
import { getReports, uploadReport } from '@services/reports'
import type { Report } from '@schemas/reports'
import { ReportsContext } from '@contexts/ReportsContext'
import { useApi } from '@hooks/useApi'

/**
 * Provides the reports context to its children, allowing them to access and manipulate the list of reports.
 * @param props - The props for the ReportsProvider component.
 * @returns A React element that wraps its children with the ReportsContext provider.
 */
export const ReportsProvider = ({ children }: { children: ReactNode }) => {
  const { data, loading } = useApi(getReports)
  const [reports, setReports] = useState<Report[]>([])
  const [filterQuery, setFilterQuery] = useState('')

  const allReports = useMemo(
    () => [...(data ?? []), ...reports],
    [data, reports],
  )

  const filteredReports = useMemo(() => {
    if (filterQuery.trim() === '') return allReports
    return allReports.filter((report) =>
      report.name.toLowerCase().includes(filterQuery.toLowerCase()),
    )
  }, [allReports, filterQuery])

  /**
   * Uploads a report file and adds it to the reports list.
   * @param file - The report file to be uploaded.
   * @returns A promise that resolves when the report is successfully uploaded and added to the list.
   */
  const addReport = async (file: File) => {
    const report = await uploadReport(file)
    setReports((prev) => [...prev, report])
  }

  /**
   * Filters the reports by name based on the provided query string.
   * @param name - The query string to filter the reports by name.
   * @returns void - Updates the filterQuery state, which triggers the filteredReports to update accordingly.
   */
  const filterByName = (name: string) => setFilterQuery(name)

  return (
    <ReportsContext
      value={{
        addReport,
        counter: filteredReports.length,
        filterByName,
        loading,
        reports: filteredReports,
      }}
    >
      {children}
    </ReportsContext>
  )
}
