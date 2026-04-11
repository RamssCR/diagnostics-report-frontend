import { describe, expect, test, vi } from 'vitest'
import { apiClient } from '@plugins/axios'
import { getReports, uploadReport } from '@services/reports'

vi.mock('@plugins/axios')

describe('Reports Service', () => {
  test('should fetch and return reports', async () => {
    const mockData = [
      {
        id: 1,
        name: 'Report 1',
        size: '1024',
        type: 'pdf',
        date: '2023-01-01T00:00:00Z',
      },
      {
        id: 2,
        name: 'Report 2',
        size: '2048',
        type: 'docx',
        date: '2023-01-02T00:00:00Z',
      },
    ]

    vi.mocked(apiClient).get.mockResolvedValue({ data: mockData })

    const reports = await getReports()

    expect(apiClient.get).toHaveBeenCalledWith('/reports.json')
    expect(reports).toEqual(mockData)
  })

  test('should simulate file upload and return a report', async () => {
    vi.useFakeTimers()
    const mockFile = new File(['dummy content'], 'example.txt', {
      type: 'text/plain',
    })

    const uploadPromise = uploadReport(mockFile)
    vi.advanceTimersByTime(2000)

    const report = await uploadPromise
    expect(report).toMatchObject({
      name: 'example.txt',
      type: 'text/plain',
    })
  })
})
