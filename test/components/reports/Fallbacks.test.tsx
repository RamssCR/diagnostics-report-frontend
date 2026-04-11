import {
  ErrorReports,
  LoadingReports,
  NoReports,
} from '@components/reports/Fallbacks'
import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'

describe('Fallback components', () => {
  test('renders NoReports component', () => {
    render(<NoReports />)
    expect(
      screen.getByRole('heading', { name: /no reports available/i }),
    ).toBeDefined()
    expect(
      screen.getByText(/please upload a report to get started/i),
    ).toBeDefined()
  })

  test('renders ErrorReports component', () => {
    render(<ErrorReports />)
    expect(
      screen.getByRole('heading', { name: /error loading reports/i }),
    ).toBeDefined()
    expect(
      screen.getByText(/an error occurred while fetching the reports/i),
    ).toBeDefined()
  })

  test('renders LoadingReports component', () => {
    render(<LoadingReports />)
    expect(screen.getAllByRole('presentation')).toHaveLength(5)
  })
})
