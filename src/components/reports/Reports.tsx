import { LoadingReports, NoReports } from './Fallbacks'
import { Header } from './Header'
import { ReportCounter } from './ReportCounter'
import { ReportItem } from './ReportItem'
import { SearchBar } from './SearchBar'
import { useReportsActions, useReportsState } from '@hooks/useReportsContext'

/**
 * The main component for displaying and managing reports.
 * @returns The reports section.
 */
export const Reports = () => {
  const { counter, loading, reports } = useReportsState()
  const { filterByName } = useReportsActions()

  return (
    <section className="w-full flex flex-col gap-4 mt-10">
      <Header />
      <ReportCounter counter={counter} loading={loading} />
      <SearchBar filter={filterByName} />
      {loading ? (
        <LoadingReports />
      ) : (
        <div className="w-full flex flex-col gap-4 mt-4 mb-8">
          {reports.map((report) => (
            <ReportItem key={report.id} {...report} />
          ))}
        </div>
      )}
      {!loading && counter === 0 && <NoReports />}
    </section>
  )
}
