import { describe, expect, test } from 'vitest'
import { formatBytes, formatDate } from '@utils/formatters'

describe('Formatters', () => {
  test('formats bytes correctly', () => {
    expect(formatBytes(0)).toBe('0 B')
    expect(formatBytes(500)).toBe('500 B')
    expect(formatBytes(1024)).toBe('1 KB')
    expect(formatBytes(1048576)).toBe('1 MB')
    expect(formatBytes(1073741824)).toBe('1 GB')
    expect(formatBytes(1099511627776)).toBe('1 TB')
  })

  test('formats date correctly', () => {
    expect(formatDate('2024-06-01')).toBe('May 31, 2024')
    expect(formatDate('2023-12-25')).toBe('Dec 24, 2023')
    expect(formatDate('2022-01-01')).toBe('Dec 31, 2021')
  })
})
