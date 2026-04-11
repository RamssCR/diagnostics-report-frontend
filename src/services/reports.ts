import { type Report, report } from '@schemas/reports'
import { apiClient } from '@plugins/axios'
import { formatBytes } from '@utils/formatters'

/**
 * Fetches the list of reports from the API and returns them as an array of Report objects.
 * @returns A promise that resolves to an array of Report objects fetched from the API.
 */
export const getReports = async (): Promise<Report[]> => {
  const { data } = await apiClient.get('/reports.json')
  return report.array().parse(data)
}

/**
 * Simulates the upload of a report file by waiting for 2 seconds and then returning a Report object with the file's details.
 * @param file - The file to be "uploaded" and processed into a Report object.
 * @returns A promise that resolves to a Report object containing the details of the uploaded file after a simulated delay.
 */
export const uploadReport = async (file: File): Promise<Report> => {
  await new Promise((resolve) => setTimeout(resolve, 2000))

  return {
    id: Math.floor(Math.random() * 1000000),
    name: file.name,
    size: formatBytes(file.size),
    type: file.type || 'Unknown',
    date: new Date().toLocaleDateString('en-US'),
  } satisfies Report
}
