import { describe, expect, test } from 'vitest'
import { apiClient } from '@plugins/axios'

describe('apiClient', () => {
  test('initiates with correct baseURL and headers', () => {
    expect(apiClient.defaults.baseURL).toBe('/api')
    expect(apiClient.defaults.headers['Content-Type']).toBe('application/json')
    expect(apiClient.defaults.headers.Accept).toBe('application/json')
  })
})
