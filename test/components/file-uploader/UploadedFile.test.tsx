import { describe, expect, test, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import UploadedFile from '@components/file-uploader/UploadedFile'
import { toast } from 'sonner'
import { uploadReport } from '@services/reports'

vi.mock('@services/reports', () => ({
  uploadReport: vi.fn(),
}))

vi.mock('@hooks/useReportsContext', () => ({
  useReportsActions: () => ({
    addReport: uploadReport,
  }),
}))

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

describe('UploadedFile Component', () => {
  const mockFile = new File(['file content'], 'test-file.txt', {
    type: 'text/plain',
  })
  const mockOnRemove = vi.fn()

  test('renders file name and size correctly', () => {
    render(<UploadedFile file={mockFile} onRemove={mockOnRemove} />)
    expect(screen.getByText('test-file.txt')).toBeDefined()
    expect(screen.getByText('12 B')).toBeDefined()
  })

  test('handles successful upload', async () => {
    vi.mocked(uploadReport).mockResolvedValueOnce({
      id: 1,
      date: '2024-01-01',
      name: 'test-file.txt',
      size: '12 B',
      type: 'text/plain',
    })

    render(<UploadedFile file={mockFile} onRemove={mockOnRemove} />)

    const uploadButton = screen.getByRole('button', { name: /upload/i })
    fireEvent.click(uploadButton)

    await vi.waitFor(() => {
      expect(uploadReport).toHaveBeenCalledWith(mockFile)
      expect(mockOnRemove).toHaveBeenCalled()
    })
  })

  test('handles upload failure', async () => {
    vi.mocked(uploadReport).mockRejectedValueOnce(new Error('Upload failed'))

    render(<UploadedFile file={mockFile} onRemove={mockOnRemove} />)

    const uploadButton = screen.getByRole('button', { name: /upload/i })
    fireEvent.click(uploadButton)

    await vi.waitFor(() => {
      expect(uploadReport).toHaveBeenCalledWith(mockFile)
      expect(toast.error).toHaveBeenCalledWith(
        'Failed to upload test-file.txt. Please try again.',
      )
    })
  })
})
