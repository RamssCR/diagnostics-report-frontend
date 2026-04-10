import { Button } from '@components/ui/Button'
import type { ChangeEvent } from 'react'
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
export const FileBrowser = ({ handleFileSelect }: FileBrowserProps) => (
  <>
    <FileUp className="mb-3 size-8 text-muted-fg" />
    <p className="mb-1 text-sm text-fg">Drag and drop your file here</p>
    <p className="mb-4 text-xs text-muted-fg">or click to browse</p>
    <Label className="cursor-pointer">
      <Input type="file" className="hidden" onChange={handleFileSelect} />
      <Button variant="outline" size="sm" asChild>
        <span>Browse files</span>
      </Button>
    </Label>
  </>
)
