import { describe, expect, test } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useReportsContext } from '@hooks/useReportsContext'
import { ReportsProvider } from '@providers/ReportsProvider'

describe('useReportsContext', () => {
  test('should throw an error when used outside of ReportsProvider', () => {
    expect(() => renderHook(() => useReportsContext())).toThrow(
      'useReportsContext must be used within a ReportsProvider',
    )
  })

  test('should return the context value when used within ReportsProvider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ReportsProvider>{children}</ReportsProvider>
    )

    const { result } = renderHook(() => useReportsContext(), { wrapper })
    expect(typeof result.current.reports).toEqual('object')
  })
})
