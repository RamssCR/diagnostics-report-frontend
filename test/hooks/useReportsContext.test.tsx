import { describe, expect, test } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useReportsActions, useReportsState } from '@hooks/useReportsContext'
import { ReportsProvider } from '@providers/ReportsProvider'

describe('useReportsContext hooks', () => {
  test('should throw an error when useReportsState is used outside of ReportsProvider', () => {
    expect(() => renderHook(() => useReportsState())).toThrow(
      'useReportsState must be used within a ReportsProvider',
    )
  })

  test('should throw an error when useReportsActions is used outside of ReportsProvider', () => {
    expect(() => renderHook(() => useReportsActions())).toThrow(
      'useReportsActions must be used within a ReportsProvider',
    )
  })

  test('should return state context value when used within ReportsProvider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ReportsProvider>{children}</ReportsProvider>
    )

    const { result } = renderHook(() => useReportsState(), { wrapper })
    expect(typeof result.current.reports).toEqual('object')
  })

  test('should return actions context value when used within ReportsProvider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ReportsProvider>{children}</ReportsProvider>
    )

    const { result } = renderHook(() => useReportsActions(), { wrapper })
    expect(typeof result.current.addReport).toEqual('function')
    expect(typeof result.current.filterByName).toEqual('function')
  })
})
