import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Label } from '@components/ui/Label'

describe('Label', () => {
  test('renders the label correctly', () => {
    render(<Label htmlFor="test">Test label</Label>)

    const label = screen.getByText('Test label')
    expect(label).toBeDefined()
    expect(label.getAttribute('for')).toBe('test')
  })

  test('applies additional class names', () => {
    render(
      <Label htmlFor="test" className="text-red-500">
        Test label
      </Label>,
    )

    const label = screen.getByText('Test label')
    expect(label.className).toContain('font-medium block')
    expect(label.className).toContain('text-red-500')
  })

  test('spreads additional props', () => {
    render(
      <Label htmlFor="test" data-testid="custom-label">
        Test label
      </Label>,
    )

    const label = screen.getByTestId('custom-label')
    expect(label).toBeDefined()
    expect(label.getAttribute('for')).toBe('test')
  })
})
