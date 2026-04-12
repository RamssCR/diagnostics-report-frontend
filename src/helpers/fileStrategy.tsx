import { File, FileChartColumnIcon } from 'lucide-react'
import type { JSX } from 'react'

const HOUNDRED_MB = 100 * 1024 * 1024
const FIFTY_MB = 50 * 1024 * 1024

type Strategy = {
  icon: JSX.Element
  validate: (file: File) => { valid: boolean; message?: string }
}

export const fileStrategy: Record<string, Strategy> = {
  pdf: {
    icon: (
      <div className="size-10 bg-purple-500/15 p-2 rounded-md flex items-center justify-center">
        <File className="size-6 text-purple-500" />
      </div>
    ),
    validate: (file: File) => {
      if (file.size > HOUNDRED_MB)
        return { valid: false, message: 'File size exceeds 100MB limit.' }
      return { valid: true }
    },
  },
  csv: {
    icon: (
      <div className="size-10 bg-teal-500/10 p-2 rounded-md flex items-center justify-center">
        <FileChartColumnIcon className="size-6 text-teal-500" />
      </div>
    ),
    validate: (file: File) => {
      if (file.size > FIFTY_MB)
        return { valid: false, message: 'File size exceeds 50MB limit.' }
      return { valid: true }
    },
  },
  xlsx: {
    icon: (
      <div className="size-10 bg-green-500/10 p-2 rounded-md flex items-center justify-center">
        <FileChartColumnIcon className="size-6 text-green-500" />
      </div>
    ),
    validate: (file: File) => {
      if (file.size > HOUNDRED_MB)
        return { valid: false, message: 'File size exceeds 100MB limit.' }
      return { valid: true }
    },
  },
  default: {
    icon: (
      <div className="size-10 bg-muted/5 p-2 rounded-md flex items-center justify-center">
        <File className="size-6 text-muted-fg/90" />
      </div>
    ),
    validate: (file: File) => {
      if (file.size > FIFTY_MB)
        return { valid: false, message: 'File size exceeds 50MB limit.' }
      return { valid: true }
    },
  },
}

/**
 * Returns the appropriate file strategy based on the file extension.
 * @param filename - The name of the file.
 * @returns The strategy for the file type.
 */
export const getFileStrategy = (filename: string): Strategy => {
  const extension = filename.split('.').pop()?.toLowerCase() ?? 'default'
  return fileStrategy[extension] ?? fileStrategy['default']
}
