import { type GenericAbortSignal, isAxiosError } from 'axios'
import { useCallback, useEffect, useState } from 'react'
import { API_ERROR_MESSAGE } from '@utils/constants'
import { ZodError } from 'zod'
import { toast } from 'sonner'

type UseApi<T> = {
  data: T | null
  loading: boolean
}

/**
 * Custom hook to fetch data from an API endpoint.
 * It manages loading, error, and data states.
 * @param endpoint - The API endpoint to fetch data from.
 * @param options - Optional Axios request configuration.
 * @returns An object containing data, error, and loading states.
 */
export const useApi = <T>(
  requestFn: (...args: unknown[]) => Promise<T>,
): UseApi<T> => {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)

  /**
   * @async
   * Fetches data from an external API.
   * Uses an AbortController to handle component unmounting and request cancellation.
   * @param signal - The AbortSignal to cancel the request if needed.
   * @returns A promise that resolves when the data is fetched or an error occurs.
   */
  const fetcher = useCallback(
    async (signal: GenericAbortSignal) => {
      setLoading(true)

      try {
        const data = await requestFn()
        return setData(data)
      } catch (err) {
        if (err instanceof ZodError) {
          const firstError =
            err.issues[0]?.message ?? 'An unknown validation error occurred.'
          toast.error(firstError)
        }

        if (isAxiosError(err)) return toast.error(err.response?.data?.message)

        return toast.error(API_ERROR_MESSAGE)
      } finally {
        if (!signal.aborted) setLoading(false)
      }
    },
    [requestFn],
  )

  useEffect(() => {
    const controller = new AbortController()
    fetcher(controller.signal)

    return () => controller.abort()
  }, [fetcher])

  return { data, loading }
}
