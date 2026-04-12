import { describe, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Reports } from '@components/reports/Reports'
import { useReportsActions, useReportsState } from '@hooks/useReportsContext'
import type { ReportsActionsContextType } from '@contexts/ReportsContext'

vi.mock('@hooks/useReportsContext')

describe('Reports Component', () => {
  const mockState = {
    counter: 2,
    loading: false,
    reports: [
      {
        id: 1,
        name: 'Report 1',
        date: '2024-01-01',
        size: '10MB',
        type: 'PDF',
      },
      {
        id: 2,
        name: 'Report 2',
        date: '2024-01-02',
        size: '20MB',
        type: 'PDF',
      },
    ],
  }

  const mockActions = {
    filterByName: vi.fn(),
  }

  test('renders the header and report counter', () => {
    vi.mocked(useReportsState).mockReturnValue(mockState)
    vi.mocked(useReportsActions).mockReturnValue(
      mockActions as unknown as ReportsActionsContextType,
    )

    render(<Reports />)
    expect(screen.getByText('Reports')).toBeDefined()
    expect(screen.getByText('2')).toBeDefined()
  })

  test('renders the search bar', () => {
    vi.mocked(useReportsState).mockReturnValue(mockState)
    vi.mocked(useReportsActions).mockReturnValue(
      mockActions as unknown as ReportsActionsContextType,
    )

    render(<Reports />)
    expect(screen.getByPlaceholderText('Search reports...')).toBeDefined()
  })

  test('renders report items', () => {
    vi.mocked(useReportsState).mockReturnValue(mockState)
    vi.mocked(useReportsActions).mockReturnValue(
      mockActions as unknown as ReportsActionsContextType,
    )

    render(<Reports />)
    expect(screen.getByText('Report 1')).toBeDefined()
    expect(screen.getByText('Report 2')).toBeDefined()
  })

  test('renders loading state', () => {
    vi.mocked(useReportsState).mockReturnValue({
      counter: 0,
      loading: true,
      reports: [],
    })
    vi.mocked(useReportsActions).mockReturnValue(
      mockActions as unknown as ReportsActionsContextType,
    )

    render(<Reports />)
    expect(screen.getAllByRole('presentation')).toBeDefined()
  })

  test('renders no reports message', () => {
    vi.mocked(useReportsState).mockReturnValue({
      counter: 0,
      loading: false,
      reports: [],
    })
    vi.mocked(useReportsActions).mockReturnValue(
      mockActions as unknown as ReportsActionsContextType,
    )

    render(<Reports />)
    expect(screen.getByText('No reports available')).toBeDefined()
  })
})
