import type { ChangeEvent, DragEvent } from 'react'
import { act, renderHook } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { useDragDrop } from '@hooks/useDragDrop'

describe('useDragDrop', () => {
  test('handles file selection', () => {
    const { result } = renderHook(() => useDragDrop())
    const file = new File(['file content'], 'test.txt', { type: 'text/plain' })

    act(() => {
      result.current.handleFileSelect({
        target: { files: [file] },
      } as unknown as ChangeEvent<HTMLInputElement>)
    })

    expect(result.current.file).toBe(file)
  })

  test('handles drag events', () => {
    const { result } = renderHook(() => useDragDrop())

    act(() => {
      result.current.handleDrag({
        type: 'dragenter',
        preventDefault: () => {},
      } as DragEvent<HTMLDivElement>)
    })
    expect(result.current.isDragging).toBe(true)

    act(() => {
      result.current.handleDrag({
        type: 'dragleave',
        preventDefault: () => {},
      } as DragEvent<HTMLDivElement>)
    })
    expect(result.current.isDragging).toBe(false)
  })

  test('handles drop event', () => {
    const { result } = renderHook(() => useDragDrop())
    const file = new File(['file content'], 'test.txt', { type: 'text/plain' })

    act(() => {
      result.current.handleDrop({
        dataTransfer: { files: [file] },
        preventDefault: vi.fn(),
      } as unknown as DragEvent<HTMLDivElement>)

      vi.waitFor(() => {
        expect(result.current.file).toBe(file)
        expect(result.current.isDragging).toBe(false)
      })
    })
  })

  test('does not set file if no files are provided', () => {
    const { result } = renderHook(() => useDragDrop())

    act(() => {
      result.current.handleFileSelect({
        target: { files: [] },
      } as unknown as ChangeEvent<HTMLInputElement>)
    })

    expect(result.current.file).toBeNull()
  })

  test('does not set file on drop if no files are provided', () => {
    const { result } = renderHook(() => useDragDrop())

    act(() => {
      result.current.handleDrop({
        dataTransfer: { files: [] },
        preventDefault: vi.fn(),
      } as unknown as DragEvent<HTMLDivElement>)
    })

    expect(result.current.file).toBeNull()
  })
})
