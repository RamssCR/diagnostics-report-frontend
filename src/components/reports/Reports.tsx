import { Header } from './Header'
import { ReportCounter } from './ReportCounter'
import { SearchBar } from './SearchBar'

export const Reports = () => {
  return (
    <section className="w-full flex flex-col gap-4 mt-10">
      <Header />
      <ReportCounter />
      <SearchBar />
    </section>
  )
}
