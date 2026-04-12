import { describe, expect, test } from 'vitest'
import { fileStrategy } from '@helpers/fileStrategy'

describe('fileStrategy', () => {
  const createMockFile = (name: string, type: string, size: number): File => {
    const file = new File(['dummy content'], name, { type })
    Object.defineProperty(file, 'size', { value: size, writable: false })
    return file
  }

  test('should return valid for a PDF file under 100MB', () => {
    const file = createMockFile('test.pdf', 'application/pdf', 50 * 1024 * 1024)
    const result = fileStrategy.pdf.validate(file)
    expect(result.valid).toBe(true)
  })

  test('should return invalid for a PDF file over 100MB', () => {
    const file = createMockFile(
      'test.pdf',
      'application/pdf',
      150 * 1024 * 1024,
    )
    const result = fileStrategy.pdf.validate(file)
    expect(result.valid).toBe(false)
    expect(result.message).toBe('File size exceeds 100MB limit.')
  })

  test('should return valid for a CSV file under 50MB', () => {
    const file = createMockFile('test.csv', 'text/csv', 25 * 1024 * 1024)
    const result = fileStrategy.csv.validate(file)
    expect(result.valid).toBe(true)
  })

  test('should return invalid for a CSV file over 50MB', () => {
    const file = createMockFile('test.csv', 'text/csv', 75 * 1024 * 1024)
    const result = fileStrategy.csv.validate(file)
    expect(result.valid).toBe(false)
    expect(result.message).toBe('File size exceeds 50MB limit.')
  })

  test('should return valid for an XLSX file under 100MB', () => {
    const file = createMockFile(
      'test.xlsx',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      50 * 1024 * 1024,
    )
    const result = fileStrategy.xlsx.validate(file)
    expect(result.valid).toBe(true)
  })

  test('should return invalid for an XLSX file over 100MB', () => {
    const file = createMockFile(
      'test.xlsx',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      150 * 1024 * 1024,
    )
    const result = fileStrategy.xlsx.validate(file)
    expect(result.valid).toBe(false)
    expect(result.message).toBe('File size exceeds 100MB limit.')
  })

  test('should return valid for a default file under 50MB', () => {
    const file = createMockFile('test.txt', 'text/plain', 25 * 1024 * 1024)
    const result = fileStrategy.default.validate(file)
    expect(result.valid).toBe(true)
  })

  test('should return invalid for a default file over 50MB', () => {
    const file = createMockFile('test.txt', 'text/plain', 75 * 1024 * 1024)
    const result = fileStrategy.default.validate(file)
    expect(result.valid).toBe(false)
    expect(result.message).toBe('File size exceeds 50MB limit.')
  })
})
