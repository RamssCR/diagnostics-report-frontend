import { Toaster as Sonner, type ToasterProps } from 'sonner'

/**
 * Toaster component for displaying toast notifications.
 * Uses the Sonner library for toast management.
 * @param props - Props for the Toaster component.
 * @returns A Toaster component with custom styles and position.
 */
export const Toaster = ({ ...props }: ToasterProps) => (
  <Sonner
    className="toaster group"
    position="bottom-right"
    theme="dark"
    richColors
    {...props}
  />
)
