/**
 * Header component for the Diagnostic Reports page.
 * @returns JSX.Element - A header section with title and description for the Diagnostic Reports page.
 */
export const Header = () => (
  <header
    className="w-full flex flex-col gap-1"
    aria-labelledby="reports-title-id"
    aria-describedby="reports-description-id"
  >
    <h2 id="reports-title-id" className="text-xl font-medium text-fg">
      Diagnostic Reports
    </h2>
    <p id="reports-description-id" className="text-sm text-muted-fg">
      Manage and analyze your diagnostic report files.
    </p>
  </header>
)
