import { describe, expect, test } from 'vitest'
import { type Report, report } from '@schemas/reports'

describe('Report schema validation', () => {
  test('valid report object should pass validation', () => {
    const validReport: Report = {
      id: 1,
      name: 'report.csv',
      size: '2MB',
      type: 'CSV',
      date: '2023-10-01',
    }

    expect(() => report.parse(validReport)).not.toThrow()
  })

  test('report object with missing fields should fail validation', () => {
    const invalidReport = {
      id: 1,
      name: 'report.csv',
      size: '2MB',
      date: '2023-10-01',
    }

    expect(() => report.parse(invalidReport)).toThrow()
  })

  test('report object with incorrect field types should fail validation', () => {
    const invalidReport = {
      id: '1',
      name: 'report.csv',
      size: '2MB',
      type: 'CSV',
      date: '2023-10-01',
    }

    expect(() => report.parse(invalidReport)).toThrow()
  })
})
