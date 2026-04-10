import { FileUploader } from '@components/file-uploader/FileUploader'
import { Layout } from '@layouts/Layout'

export const App = () => {
  return (
    <main className="w-full min-h-screen flex flex-col">
      <Layout>
        <FileUploader />
      </Layout>
    </main>
  )
}
