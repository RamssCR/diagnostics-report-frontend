import { Header } from '@components/header/Header'
import type { ReactNode } from 'react'

/**
 * A simple layout component that centers its children and limits the maximum width.
 * @param props - The children to be rendered inside the layout.
 * @returns A React element that wraps the children in a centered container with a maximum width.
 */
export const Layout = ({ children }: { children?: ReactNode }) => (
  <div className="max-w-[80em] mx-auto w-full flex flex-col items-center px-4">
    <Header />
    {children}
  </div>
)
