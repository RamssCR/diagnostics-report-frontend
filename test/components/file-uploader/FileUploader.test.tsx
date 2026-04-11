import { describe, expect, test, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { FileUploader } from '@components/file-uploader/FileUploader'
import { useDragDrop } from '@hooks/useDragDrop'

vi.mock('@hooks/useDragDrop')
vi.mock('@services/reports', () => ({
  uploadFile: vi.fn(),
}))
vi.mock('@hooks/useReportsContext', () => ({
  useReportsContext: () => ({
    addReport: vi.fn().mockResolvedValue({ id: '123', name: 'example.txt' }),
  }),
}))

describe('FileUploader Component', () => {
  test('renders FileBrowser when no file is selected', () => {
    vi.mocked(useDragDrop).mockReturnValue({
      file: null,
      handleDrag: vi.fn(),
      handleDrop: vi.fn(),
      handleFileSelect: vi.fn(),
      isDragging: false,
      removeFile: vi.fn(),
    })

    render(<FileUploader />)
    expect(screen.getByText('Drag and drop your file here')).toBeDefined()
  })

  test('renders UploadedFile when a file is selected', async () => {
    const mockFile = new File(['dummy content'], 'example.txt', {
      type: 'text/plain',
    })
    vi.mocked(useDragDrop).mockReturnValue({
      file: mockFile,
      handleDrag: vi.fn(),
      handleDrop: vi.fn(),
      handleFileSelect: vi.fn(),
      isDragging: false,
      removeFile: vi.fn(),
    })

    render(<FileUploader />)

    await waitFor(
      () => {
        expect(screen.getByText(/example.txt/i)).toBeDefined()
      },
      { timeout: 3000 },
    )
  })
})
