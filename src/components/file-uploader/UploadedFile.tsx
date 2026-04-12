import { FileUp, Upload, X } from 'lucide-react'
import { useState, useTransition } from 'react'
import { Button } from '@components/ui/Button'
import { Spinner } from '@components/ui/Spinner'
import { formatBytes } from '@utils/formatters'
import { toast } from 'sonner'
import { useReportsActions } from '@hooks/useReportsContext'
import { getFileStrategy } from '@helpers/fileStrategy'

type UploadedFileProps = {
  file: File
  onRemove: () => void
}

/**
 * UploadedFile component represents a single file that has been selected for upload.
 * @param props - The properties for the UploadedFile component.
 * @returns JSX.Element representing the uploaded file with its name, size, and a remove button.
 */
export default function UploadedFile({ file, onRemove }: UploadedFileProps) {
  const { addReport } = useReportsActions()
  const [isPending, startTransition] = useTransition()
  const [fileStatus, setFileStatus] = useState<Record<string, boolean>>({
    loading: false,
    success: false,
    error: false,
  })

  /**
   * handleUpload function simulates the upload of the file.
   * @returns void - This function does not return anything, but it initiates the upload process for the file when called.
   */
  const handleUpload = () =>
    startTransition(async () => {
      const strategy = getFileStrategy(file.name)
      const validation = strategy.validate(file)

      if (!validation.valid) {
        toast.error(
          validation?.message ??
            'Invalid file. Please select a different file.',
        )
        return
      }
      setFileStatus({ loading: true, success: false, error: false })

      try {
        await addReport(file)
        toast.success(`${file.name} uploaded successfully!`)
        setFileStatus({ loading: false, success: true, error: false })
        onRemove()
      } catch {
        setFileStatus({ loading: false, success: false, error: true })
        toast.error(`Failed to upload ${file.name}. Please try again.`)
      }
    })

  return (
    <div className="flex w-full items-center justify-between gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <FileUp className="size-5 text-primary" />
      </div>
      <div className="min-w-0 flex-1">
        <p
          className="truncate text-sm font-medium text-foreground w-3/4 line-clamp-2"
          title={file.name}
        >
          {file.name}
        </p>
        <p className="text-xs text-muted-foreground">
          {formatBytes(file.size)}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="size-8 shrink-0"
          onClick={onRemove}
          title="Remove file"
          disabled={isPending}
        >
          <X className="size-4" />
          <span className="sr-only">Remove file</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="size-8 shrink-0 p-2"
          title="Upload file"
          onClick={handleUpload}
          disabled={isPending}
        >
          {isPending ? (
            <Spinner className="size-4 shrink-0 border-2 border-fg border-t-transparent" />
          ) : (
            <Upload className="size-8" />
          )}
          <span className="sr-only">Upload file</span>
        </Button>
      </div>

      <section
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {fileStatus.loading && 'Uploading file...'}
        {fileStatus.success && 'File uploaded successfully!'}
        {fileStatus.error && 'Failed to upload file.'}
      </section>
    </div>
  )
}
