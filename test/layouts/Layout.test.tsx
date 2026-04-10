import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Layout } from '@layouts/Layout'

describe('Layout Component', () => {
  test('renders children correctly', () => {
    render(
      <Layout>
        <div data-testid="child">Child Content</div>
      </Layout>,
    )

    const childElement = screen.getByTestId('child')
    expect(childElement).toBeDefined()
    expect(childElement.textContent).toBe('Child Content')
  })
})
