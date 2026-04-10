import { describe, expect, test } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { Toaster } from '@components/ui/Toaster'
import { toast } from 'sonner'

describe('Toaster', () => {
  test('renders the component and calls a notification toast', async () => {
    render(<Toaster className="py-5" />)

    toast.success('Test success message')
    await waitFor(() => {
      expect(screen.getByText('Test success message')).toBeDefined()
    })
  })
})
