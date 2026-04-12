import { beforeEach, describe, expect, test, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { getReports, uploadReport } from '@services/reports'
import {
  ReportsActionsContext,
  ReportsStateContext,
} from '@contexts/ReportsContext'
import { ReportsProvider } from '@providers/ReportsProvider'

vi.mock('@services/reports', () => ({
  getReports: vi.fn(),
  uploadReport: vi.fn(),
}))

describe('ReportsProvider', () => {
  const mockReports = [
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
  ]

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(getReports).mockResolvedValue(mockReports)
    vi.mocked(uploadReport).mockResolvedValue({
      id: 3,
      name: 'Report 3',
      date: '2024-01-03',
      type: 'Type C',
      size: '30MB',
    })
  })

  test('should provide reports context values', async () => {
    render(
      <ReportsProvider>
        <ReportsStateContext.Consumer>
          {(value) => (
            <>
              <div data-testid="reports">
                {JSON.stringify(value?.reports ?? [])}
              </div>
              <div data-testid="counter">{value?.counter ?? 0}</div>
              <div data-testid="loading">{String(value?.loading)}</div>
            </>
          )}
        </ReportsStateContext.Consumer>
      </ReportsProvider>,
    )

    await waitFor(() => {
      expect(screen.getByTestId('reports').textContent).toBe(
        JSON.stringify(mockReports),
      )
      expect(screen.getByTestId('counter').textContent).toBe('2')
      expect(screen.getByTestId('loading').textContent).toBe('false')
    })
  })

  test('should add a report when addReport is called', async () => {
    render(
      <ReportsProvider>
        <ReportsActionsContext.Consumer>
          {(value) => {
            return (
              <button
                onClick={() => value?.addReport(new File([], 'report.csv'))}
              >
                Add Report
              </button>
            )
          }}
        </ReportsActionsContext.Consumer>
      </ReportsProvider>,
    )

    fireEvent.click(screen.getByText('Add Report'))
    expect(uploadReport).toHaveBeenCalled()
    expect(screen.getByText('Add Report')).toBeDefined()
  })

  test('should filter reports by name when filterByName is called', async () => {
    render(
      <ReportsProvider>
        <ReportsActionsContext.Consumer>
          {(actions) => (
            <ReportsStateContext.Consumer>
              {(state) => {
                return (
                  <>
                    <input
                      type="text"
                      placeholder="Filter by name"
                      onChange={(e) => actions?.filterByName(e.target.value)}
                    />
                    <div data-testid="reports-count">{state?.counter}</div>
                  </>
                )
              }}
            </ReportsStateContext.Consumer>
          )}
        </ReportsActionsContext.Consumer>
      </ReportsProvider>,
    )

    await waitFor(() => {
      expect(screen.getByTestId('reports-count').textContent).toBe('2')
    })

    fireEvent.change(screen.getByPlaceholderText('Filter by name'), {
      target: { value: 'Report 1' },
    })

    await waitFor(() => {
      expect(screen.getByTestId('reports-count').textContent).toBe('1')
    })
  })
})
