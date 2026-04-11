import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { SearchBar } from '@components/reports/SearchBar'

describe('SearchBar', () => {
  test('renders the search input and icons correctly', () => {
    const mockFilter = vi.fn()
    render(<SearchBar filter={mockFilter} />)

    const input = screen.getByPlaceholderText('Search reports...')
    const searchIcon = screen.getByLabelText('Search reports by name')
    const clearButton = screen.queryByLabelText('Clear search')

    expect(input).toBeDefined()
    expect(searchIcon).toBeDefined()
    expect(clearButton).toBeNull()
  })

  test('calls filter function on input change with debounce', async () => {
    vi.useFakeTimers()
    const mockFilter = vi.fn()
    render(<SearchBar filter={mockFilter} />)

    const input = screen.getByPlaceholderText('Search reports...')

    act(() => {
      fireEvent.change(input, { target: { value: 'test' } })
    })

    expect(input.getAttribute('value')).toBe('test')
    expect(mockFilter).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(300)
    })

    expect(mockFilter).toHaveBeenCalledWith('test')
  })

  test('clears the search input and calls filter with empty string on clear button click', () => {
    const mockFilter = vi.fn()
    render(<SearchBar filter={mockFilter} />)

    const input = screen.getByPlaceholderText('Search reports...')

    act(() => {
      fireEvent.change(input, { target: { value: 'test' } })
    })

    const clearButton = screen.getByLabelText('Clear search')
    expect(clearButton).toBeDefined()

    act(() => {
      fireEvent.click(clearButton)
    })

    expect(input.getAttribute('value')).toBe('')
    expect(mockFilter).toHaveBeenCalledWith('')
  })
})
