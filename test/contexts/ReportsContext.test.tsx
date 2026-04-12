import { describe, expect, test, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import {
  ReportsActionsContext,
  ReportsStateContext,
} from '@contexts/ReportsContext'

describe('ReportsContext', () => {
  const mockAddReport = vi.fn()
  const mockFilterByName = vi.fn()

  const mockStateContextValue = {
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
    counter: 2,
    loading: false,
  }

  const mockActionsContextValue = {
    addReport: mockAddReport,
    filterByName: mockFilterByName,
  }

  test('should provide reports context values', () => {
    render(
      <ReportsActionsContext value={mockActionsContextValue}>
        <ReportsStateContext value={mockStateContextValue}>
          <ReportsStateContext.Consumer>
            {(value) => {
              expect(value).toEqual(mockStateContextValue)
              return null
            }}
          </ReportsStateContext.Consumer>
        </ReportsStateContext>
      </ReportsActionsContext>,
    )
  })

  test('should provide reports actions context values', () => {
    render(
      <ReportsActionsContext value={mockActionsContextValue}>
        <ReportsActionsContext.Consumer>
          {(value) => {
            expect(value).toEqual(mockActionsContextValue)
            return null
          }}
        </ReportsActionsContext.Consumer>
      </ReportsActionsContext>,
    )
  })

  test('should call addReport when a report is added', async () => {
    render(
      <ReportsActionsContext value={mockActionsContextValue}>
        <button
          onClick={() =>
            mockActionsContextValue.addReport(new File([], 'report.csv'))
          }
        >
          Add Report
        </button>
      </ReportsActionsContext>,
    )

    fireEvent.click(screen.getByText('Add Report'))
    expect(mockAddReport).toHaveBeenCalledWith(expect.any(File))
  })

  test('should call filterByName when filtering reports', () => {
    render(
      <ReportsActionsContext value={mockActionsContextValue}>
        <input
          type="text"
          placeholder="Filter by name"
          onChange={(e) => mockActionsContextValue.filterByName(e.target.value)}
        />
      </ReportsActionsContext>,
    )

    fireEvent.change(screen.getByPlaceholderText('Filter by name'), {
      target: { value: 'Report 1' },
    })
    expect(mockFilterByName).toHaveBeenCalledWith('Report 1')
  })
})
