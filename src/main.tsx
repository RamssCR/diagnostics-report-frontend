import './index.css'
import { App } from './App.tsx'
import { StrictMode } from 'react'
import { Toaster } from '@components/ui/Toaster.tsx'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from '@components/errors/ErrorBoundary.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
      <Toaster />
    </ErrorBoundary>
  </StrictMode>,
)
