import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Header } from '@components/header/Header'

describe('Header component', () => {
  test('renders the header with title and version information', () => {
    render(<Header />)

    const titleElement = screen.getByText('DALOG Diagnostics')
    const versionElement = screen.getByText('Report Management System v1.0')

    expect(titleElement).toBeDefined()
    expect(versionElement).toBeDefined()
  })

  test('has the correct class names for styling', () => {
    render(<Header />)

    const headerElement = screen.getByRole('banner')

    expect(headerElement.className).toContain('w-full')
    expect(headerElement.className).toContain('py-4')
  })
})
