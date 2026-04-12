import { Calendar, HardDrive } from 'lucide-react'
import type { Report } from '@schemas/reports'
import { formatDate } from '@utils/formatters'
import { getFileStrategy } from '@helpers/fileStrategy'

/**
 * Component to display a single report item in the reports list.
 * @param props - The properties of the report item, including date, name, size, and type.
 * @returns A JSX element representing the report item.
 */
export const ReportItem = ({ date, name, size, type }: Report) => {
  const strategy = getFileStrategy(name)

  return (
    <article
      className="w-full border border-muted/25 bg-fg/5 py-3 px-4 rounded-lg gap-2 flex items-center justify-between"
      aria-label={`Diagnostic report for file ${name}`}
    >
      <section className="w-full flex items-center gap-4 max-w-[14.5em] min-[520px]:max-w-max line-clamp-1">
        <div className="size-10 bg-primary-bg/10 p-2 rounded-md flex items-center justify-center">
          {strategy.icon}
        </div>
        <section className="flex flex-col items-start gap-1">
          <h3 className="text-sm font-medium text-fg wrap-break-words line-clamp-1 font-mono">
            {name}
          </h3>
          <section className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <HardDrive className="size-4 text-muted-fg/75" />
              <span className="text-xs text-muted-fg/75">{size}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="size-4 text-muted-fg/75" />
              <span className="text-xs text-muted-fg/75">
                {formatDate(date)}
              </span>
            </div>
          </section>
        </section>
      </section>
      <span className="bg-muted/35 block text-fg text-[0.75em] font-medium px-4.5 py-1.5 rounded-sm">
        {type}
      </span>
    </article>
  )
}
