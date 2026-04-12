import { describe, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Reports } from '@components/reports/Reports'
import { useReportsContext } from '@hooks/useReportsContext'

vi.mock('@hooks/useReportsContext')

describe('Reports Component', () => {
  test('renders the header and report counter', () => {
    vi.mocked(useReportsContext).mockReturnValue({
      counter: 2,
      filterByName: vi.fn(),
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
      addReport: vi.fn(),
    })
    render(<Reports />)
    expect(screen.getByText('Reports')).toBeDefined()
    expect(screen.getByText('2')).toBeDefined()
  })

  test('renders the search bar', () => {
    vi.mocked(useReportsContext).mockReturnValue({
      counter: 2,
      filterByName: vi.fn(),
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
      addReport: vi.fn(),
    })

    render(<Reports />)
    expect(screen.getByPlaceholderText('Search reports...')).toBeDefined()
  })

  test('renders report items', () => {
    vi.mocked(useReportsContext).mockReturnValue({
      counter: 2,
      filterByName: vi.fn(),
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
      addReport: vi.fn(),
    })
    render(<Reports />)
    expect(screen.getByText('Report 1')).toBeDefined()
    expect(screen.getByText('Report 2')).toBeDefined()
  })

  test('renders loading state', () => {
    vi.mocked(useReportsContext).mockReturnValue({
      counter: 0,
      filterByName: vi.fn(),
      loading: true,
      reports: [],
      addReport: vi.fn(),
    })
    render(<Reports />)
    expect(screen.getAllByRole('presentation')).toBeDefined()
  })

  test('renders no reports message', () => {
    vi.mocked(useReportsContext).mockReturnValue({
      counter: 0,
      filterByName: vi.fn(),
      loading: false,
      reports: [],
      addReport: vi.fn(),
    })
    render(<Reports />)
    expect(screen.getByText('No reports available')).toBeDefined()
  })
})
