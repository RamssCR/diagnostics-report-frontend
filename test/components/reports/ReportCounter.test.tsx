import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ReportCounter } from '@components/reports/ReportCounter'

describe('ReportCounter', () => {
  test('displays the correct number of reports', () => {
    render(<ReportCounter counter={5} loading={false} />)
    expect(screen.getByText('5')).toBeDefined()
  })

  test('displays loading state', () => {
    render(<ReportCounter counter={0} loading={true} />)
    expect(screen.getByText('...')).toBeDefined()
  })
})
