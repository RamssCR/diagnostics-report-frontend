import { FileUploader } from '@components/file-uploader/FileUploader'
import { Reports } from '@components/reports/Reports'
import { Layout } from '@layouts/Layout'

export const App = () => {
  return (
    <main className="w-full min-h-screen flex flex-col">
      <Layout>
        <FileUploader />
        <Reports />
      </Layout>
    </main>
  )
}
