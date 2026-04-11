import { type ChangeEvent, useId, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useDebounce } from '@hooks/useDebounce'

/**
 * A search bar component for filtering reports by name.
 * @returns JSX.Element - A styled search input with an icon and clear button.
 */
export const SearchBar = ({ filter }: { filter: (query: string) => void }) => {
  const searchId = useId()
  const debounce = useDebounce((value: string) => filter(value))
  const [searchQuery, setSearchQuery] = useState('')

  /**
   * Handles changes to the search input and updates the search query state.
   * @param e - The change event from the input field, containing the new search query value.
   * @returns void - Updates the searchQuery state with the current input value.
   */
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
    debounce(e.target.value)
  }

  /**
   * Clears the search input and resets the search query state to an empty string.
   * @returns void - Resets the searchQuery state, effectively clearing the search input field.
   */
  const handleClearSearch = () => {
    setSearchQuery('')
    filter('')
  }

  return (
    <div className="relative flex-1">
      <label htmlFor={searchId} className="sr-only">
        Search reports by name
      </label>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-fg" />
      <input
        id={searchId}
        type="text"
        placeholder="Search reports..."
        value={searchQuery}
        onChange={handleSearchChange}
        className="w-full pl-10 pr-10 py-2.5 border border-muted/25 bg-fg/5 rounded-lg text-fg placeholder:text-muted-fg/80 focus:outline-none focus:ring-2 focus:ring-primary-bg/50 focus:border-primary-bg/50 transition-all font-mono text-sm"
        aria-label="Search reports by name"
      />
      {searchQuery && (
        <button
          type="button"
          onClick={handleClearSearch}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md hover:bg-secondary transition-colors"
          aria-label="Clear search"
        >
          <X className="size-4 text-muted-fg" />
        </button>
      )}
    </div>
  )
}
