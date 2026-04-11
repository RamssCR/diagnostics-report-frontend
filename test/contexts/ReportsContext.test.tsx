import { describe, expect, test, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { ReportsContext } from '@contexts/ReportsContext'

describe('ReportsContext', () => {
  const mockAddReport = vi.fn()
  const mockFilterByName = vi.fn()

  const mockContextValue = {
    reports: [
      {
        id: 1,
        name: 'Report 1',
        date: '2024-01-01',
        type: 'Type A',
        size: '10MB',
      },
      {
        id: 2,
        name: 'Report 2',
        date: '2024-01-02',
        type: 'Type B',
        size: '20MB',
      },
    ],
    addReport: mockAddReport,
    filterByName: mockFilterByName,
    counter: 2,
    loading: false,
  }

  test('should provide reports context values', () => {
    render(
      <ReportsContext value={mockContextValue}>
        <ReportsContext.Consumer>
          {(value) => {
            expect(value).toEqual(mockContextValue)
            return null
          }}
        </ReportsContext.Consumer>
      </ReportsContext>,
    )
  })

  test('should call addReport when a report is added', async () => {
    render(
      <ReportsContext value={mockContextValue}>
        <button
          onClick={() => mockContextValue.addReport(new File([], 'report.csv'))}
        >
          Add Report
        </button>
      </ReportsContext>,
    )

    fireEvent.click(screen.getByText('Add Report'))
    expect(mockAddReport).toHaveBeenCalledWith(new File([], 'report.csv'))
  })

  test('should call filterByName when filtering reports', () => {
    render(
      <ReportsContext value={mockContextValue}>
        <input
          type="text"
          placeholder="Filter by name"
          onChange={(e) => mockContextValue.filterByName(e.target.value)}
        />
      </ReportsContext>,
    )

    fireEvent.change(screen.getByPlaceholderText('Filter by name'), {
      target: { value: 'Report 1' },
    })
    expect(mockFilterByName).toHaveBeenCalledWith('Report 1')
  })
})
