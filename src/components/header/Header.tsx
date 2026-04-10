/**
 * Header component for the DALOG Diagnostics Report Management System.
 * @returns A React element that represents the header of the application, including the title and version information.
 */
export const Header = () => (
  <header
    className="w-full flex flex-col py-4"
    aria-labelledby="header-title-id"
    aria-describedby="header-description-id"
  >
    <h1 id="header-title-id" className="text-xl font-medium mb-1">
      DALOG Diagnostics
    </h1>
    <p id="header-description-id" className="text-muted-fg font-light">
      Report Management System v1.0
    </p>
  </header>
)
