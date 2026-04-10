import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { Button } from '@components/ui/Button'

describe('Button', () => {
  test('renders the button correctly', () => {
    render(
      <Button variant="outline" size="md">
        <span>Click me</span>
      </Button>,
    )

    const button = screen.getByText('Click me')
    expect(button).toBeDefined()
  })

  test('calls the onClick function when clicked', () => {
    const onClick = vi.fn()
    render(
      <Button
        type="reset"
        variant="outline"
        size="md"
        className="px-4"
        onClick={onClick}
      >
        Click me
      </Button>,
    )

    const button = screen.getByText('Click me')
    fireEvent.click(button)

    expect(onClick).toHaveBeenCalled()
  })
})
