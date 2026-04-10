import { describe, expect, test, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { FileBrowser } from '@components/file-uploader/FileManager'

describe('FileBrowser Component', () => {
  test('renders the FileBrowser component', () => {
    const handleFileSelect = vi.fn()
    render(<FileBrowser handleFileSelect={handleFileSelect} />)

    expect(screen.getByText(/Drag and drop your file here/i)).toBeDefined()

    const fileInput = screen.getByLabelText(/Browse files/i)
    expect(fileInput).toBeDefined()
  })

  test('calls handleFileSelect when a file is selected', () => {
    const handleFileSelect = vi.fn()
    render(<FileBrowser handleFileSelect={handleFileSelect} />)

    const fileInput = screen.getByLabelText(/Browse files/i)
    const file = new File(['file content'], 'test-file.txt', {
      type: 'text/plain',
    })

    fireEvent.change(fileInput, { target: { files: [file] } })

    expect(handleFileSelect).toHaveBeenCalledTimes(1)
  })
})
