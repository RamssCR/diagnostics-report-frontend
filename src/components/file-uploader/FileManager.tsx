import { Button } from '@components/ui/Button'
import { type ChangeEvent, useId, useRef } from 'react'
import { FileUp } from 'lucide-react'
import { Input } from '@components/ui/Input'
import { Label } from '@components/ui/Label'

type FileBrowserProps = {
  handleFileSelect: (event: ChangeEvent<HTMLInputElement>) => void
}

/**
 * FileBrowser component provides a UI for users to select files for upload.
 * @param props - The properties for the FileBrowser component, including a handler for file selection.
 * @returns JSX.Element representing the file browser with drag-and-drop and browse functionality.
 */
export const FileBrowser = ({ handleFileSelect }: FileBrowserProps) => {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)

  /**
   * openFilePicker function programmatically triggers a click on the
   * hidden file input element to open the file picker dialog.
   */
  const openFilePicker = () => inputRef.current?.click()

  return (
    <>
      <FileUp className="mb-3 size-8 text-muted-fg" />
      <p className="mb-1 text-sm text-fg">Drag and drop your file here</p>
      <p className="mb-4 text-xs text-muted-fg">or click to browse</p>
      <Label htmlFor={inputId} className="sr-only">
        Browse files
      </Label>
      <Input
        ref={inputRef}
        id={inputId}
        type="file"
        className="sr-only"
        onChange={handleFileSelect}
        tabIndex={-1}
      />
      <Button
        variant="outline"
        size="sm"
        onClick={openFilePicker}
        aria-controls={inputId}
      >
        Browse files
      </Button>
    </>
  )
}
