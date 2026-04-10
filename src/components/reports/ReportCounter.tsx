import { Database } from 'lucide-react'

/**
 * A simple component that displays the number of reports and the system status.
 * @returns JSX.Element - A styled article element showing the report count and system status.
 */
export const ReportCounter = () => {
  return (
    <article className="border border-muted/25 bg-fg/5 rounded-lg py-2.5 px-4 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <Database className="size-4 text-muted-fg/70" />
        <p className="text-sm font-medium text-muted-fg/80">
          <span className="text-fg">0 </span>
          Reports
        </p>
      </div>
      <p className="flex items-center gap-2 text-success font-medium text-[0.85em]">
        <span className="size-2 rounded-full bg-success animate-pulse" />
        System Online
      </p>
    </article>
  )
}
