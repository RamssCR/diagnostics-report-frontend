import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Skeleton } from '@components/ui/Skeleton'

describe('Skeleton Component', () => {
  test('renders with default styles', () => {
    render(<Skeleton data-testid="skeleton" />)

    const skeletonElement = screen.getByTestId('skeleton')
    expect(skeletonElement).toBeDefined()
    expect(skeletonElement.className).toContain('animate-pulse')
    expect(skeletonElement.className).toContain('rounded-md')
  })

  test('accepts additional class names', () => {
    render(<Skeleton className="custom-class" data-testid="skeleton" />)

    const skeletonElement = screen.getByTestId('skeleton')
    expect(skeletonElement.className).toContain('custom-class')
  })

  test('has appropriate accessibility attributes', () => {
    render(<Skeleton data-testid="skeleton" />)

    const skeletonElement = screen.getByTestId('skeleton')
    expect(skeletonElement.getAttribute('role')).toBe('status')
    expect(skeletonElement.getAttribute('aria-live')).toBe('polite')
    expect(skeletonElement.getAttribute('aria-busy')).toBe('true')
  })
})
