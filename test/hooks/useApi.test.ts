import { AxiosError, type AxiosResponse } from 'axios'
import { act, renderHook } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { ZodError } from 'zod'
import { toast } from 'sonner'
import { useApi } from '@hooks/useApi'

vi.mock('sonner', () => ({
  toast: {
    error: vi.fn(),
  },
}))

describe('useApi', () => {
  test('should fetch data successfully', async () => {
    const mockData = { message: 'Success' }
    const mockRequestFn = vi.fn().mockResolvedValue(mockData)

    const { result } = renderHook(() => useApi(mockRequestFn))

    expect(result.current.loading).toBe(true)

    await act(async () => {
      await result.current.data
    })

    expect(result.current.data).toEqual(mockData)
    expect(result.current.loading).toBe(false)
  })

  test('should handle errors correctly', async () => {
    const mockError = new Error('Network Error')
    const mockRequestFn = vi.fn().mockRejectedValue(mockError)

    const { result } = renderHook(() => useApi(mockRequestFn))

    expect(result.current.loading).toBe(true)

    await act(async () => {
      await result.current.data
    })

    expect(toast.error).toHaveBeenCalledWith(
      'An error occurred while fetching data. Please try again later.',
    )
    expect(result.current.loading).toBe(false)
  })

  test('should handle ZodError correctly', async () => {
    const mockZodError = new ZodError([
      {
        message: 'Validation Error',
        path: [''],
        code: 'invalid_type',
        expected: 'string',
      },
    ])
    const mockRequestFn = vi.fn().mockRejectedValue(mockZodError)

    const { result } = renderHook(() => useApi(mockRequestFn))

    expect(result.current.loading).toBe(true)

    await act(async () => {
      await result.current.data
    })

    expect(toast.error).toHaveBeenCalledWith('Validation Error')
    expect(result.current.loading).toBe(false)
  })

  test('should handle AxiosError correctly', async () => {
    const mockAxiosError = new AxiosError('Request failed')
    mockAxiosError.response = {
      data: { message: 'API Error' },
    } as AxiosResponse
    const mockRequestFn = vi.fn().mockRejectedValue(mockAxiosError)

    const { result } = renderHook(() => useApi(mockRequestFn))

    expect(result.current.loading).toBe(true)

    await act(async () => {
      await result.current.data
    })

    expect(toast.error).toHaveBeenCalledWith('API Error')
    expect(result.current.loading).toBe(false)
  })

  test('displays a generic error message if no zod error message is available', async () => {
    const mockZodError = new ZodError([
      {
        message: null as unknown as string,
        path: [''],
        code: 'invalid_type',
        expected: 'string',
      },
    ])
    const mockRequestFn = vi.fn().mockRejectedValue(mockZodError)
    const { result } = renderHook(() => useApi(mockRequestFn))

    expect(result.current.loading).toBe(true)

    await act(async () => {
      await result.current.data
    })

    expect(toast.error).toHaveBeenCalledWith(
      'An unknown validation error occurred.',
    )
    expect(result.current.loading).toBe(false)
  })

  test('sets loading to false after an error occurs', async () => {
    const mockError = new Error('Network Error')
    const mockRequestFn = vi.fn().mockRejectedValue(mockError)

    const { result } = renderHook(() => useApi(mockRequestFn))

    expect(result.current.loading).toBe(true)
    await act(async () => {
      await result.current.data
    })

    expect(result.current.loading).toBe(false)
  })

  test('aborts the request in the finally statement', async () => {
    const mockRequestFn = vi.fn().mockResolvedValue({ message: 'Success' })
    const { result, unmount } = renderHook(() => useApi(mockRequestFn))

    expect(result.current.loading).toBe(true)
    unmount()
    expect(result.current.loading).toBe(true)
  })
})
