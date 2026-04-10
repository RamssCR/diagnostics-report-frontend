import { type ChangeEvent, type DragEvent, useState } from 'react'

/**
 * A custom hook to handle drag and drop file uploads.
 * @returns An object containing the selected file, drag event handlers, and the dragging state.
 */
export const useDragDrop = () => {
  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  /**
   * Handles the file selection from an input element.
   * @param e - The change event from the file input element.
   * @returns void
   */
  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0])
  }

  /**
   * Removes the currently selected file by setting the file state to null.
   * @returns void
   */
  const removeFile = () => setFile(null)

  /**
   * Handles the drag events to update the dragging state.
   * @param e - The drag event from the div element.
   * @returns void
   */
  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(e.type === 'dragenter' || e.type === 'dragover')
  }

  /**
   * Handles the drop event to set the selected file and reset the dragging state.
   * @param e - The drop event from the div element.
   * @returns void
   */
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files?.[0]) setFile(e.dataTransfer.files[0])
  }

  return {
    file,
    handleDrag,
    handleDrop,
    handleFileSelect,
    isDragging,
    removeFile,
  }
}
