/**
 * Formats bytes as human-readable string.
 * @param bytes - The number of bytes.
 * @returns The formatted string.
 */
export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const SIZES = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${Number.parseFloat((bytes / k ** i).toFixed(1))} ${SIZES[i]}`
}

/**
 * Formats a locale date string into a more readable format.
 * @param localeDate - The locale date string to format.
 * @returns The formatted date string.
 */
export const formatDate = (localeDate: string): string =>
  new Date(localeDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
