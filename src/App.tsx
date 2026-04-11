import { FileUploader } from '@components/file-uploader/FileUploader'
import { Layout } from '@layouts/Layout'
import { Reports } from '@components/reports/Reports'
import { ReportsProvider } from '@providers/ReportsProvider'

/**
 * The main application component that sets up the layout and provides the reports context to its children.
 * @returns A React element that represents the main application.
 */
export const App = () => {
  return (
    <main className="w-full min-h-screen flex flex-col">
      <Layout>
        <ReportsProvider>
          <FileUploader />
          <Reports />
        </ReportsProvider>
      </Layout>
    </main>
  )
}
