import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ReportItem } from '@components/reports/ReportItem'

describe('ReportItem component', () => {
  test('renders report item with correct data', () => {
    const report = {
      date: '2024-06-01T12:00:00Z',
      name: 'diagnostic_report_01.json',
      size: '2 MB',
      type: 'JSON',
      id: 1,
    }

    render(<ReportItem {...report} />)

    expect(screen.getByText('diagnostic_report_01.json')).toBeDefined()
    expect(screen.getByText('2 MB')).toBeDefined()
    expect(screen.getByText('Jun 1, 2024')).toBeDefined()
    expect(screen.getByText('JSON')).toBeDefined()
  })
})
