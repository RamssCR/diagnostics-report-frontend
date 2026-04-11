import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Header } from '@components/reports/Header'

describe('Header component', () => {
  test('renders the header with title and description', () => {
    render(<Header />)

    const titleElement = screen.getByRole('heading', {
      name: /diagnostic reports/i,
    })
    const descriptionElement = screen.getByText(
      /manage and analyze your diagnostic report files/i,
    )

    expect(titleElement).toBeDefined()
    expect(descriptionElement).toBeDefined()
  })
})
