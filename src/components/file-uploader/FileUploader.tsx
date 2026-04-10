import { Suspense, lazy } from 'react'
import { FileBrowser } from './FileManager'
import { Spinner } from '@components/ui/Spinner'
import { classMerger } from '@utils/classMerger'
import { useDragDrop } from '@hooks/useDragDrop'

const UploadedFile = lazy(() => import('./UploadedFile'))

/**
 * Loader component provides a visual indication of loading state while a file is being processed.
 * @returns JSX.Element representing a loading spinner and message, with accessibility features for screen readers.
 */
const Loader = () => (
  <div className="flex items-center gap-2" aria-busy="true" aria-live="polite">
    <Spinner />
    <p className="text-sm text-fg/80">Loading file...</p>
  </div>
)

/**
 * FileUploader component provides a user interface for uploading files through drag-and-drop or file selection.
 * @returns JSX.Element representing the file uploader component with drag-and-drop and file selection functionality.
 */
export const FileUploader = () => {
  const {
    file,
    handleDrag,
    handleDrop,
    handleFileSelect,
    isDragging,
    removeFile,
  } = useDragDrop()

  return (
    <section className="w-full">
      <div
        className={classMerger(
          'mt-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition-colors',
          isDragging ? 'border-primary-bg bg-primary-bg/5' : 'border-muted',
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {file ? (
          <Suspense fallback={<Loader />}>
            <UploadedFile file={file} onRemove={removeFile} />
          </Suspense>
        ) : (
          <FileBrowser handleFileSelect={handleFileSelect} />
        )}
      </div>
    </section>
  )
}
