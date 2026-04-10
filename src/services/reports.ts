import { type Report, report } from '@schemas/reports'
import { apiClient } from '@plugins/axios'

export const getReports = async (): Promise<Report[]> => {
  const { data } = await apiClient.get('/reports')
  return report.array().parse(data)
}
