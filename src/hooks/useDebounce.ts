import { useCallback, useEffect, useRef } from 'react'
import { DEBOUNCE_DELAY } from '@utils/constants'

/**
 * Custom hook to debounce a function call.
 * This hook returns a debounced version of the provided function,
 * which delays its execution until after a specified delay period
 * has passed since the last time it was invoked.
 * @param callback - The function to be debounced.
 * @param delay - The delay in milliseconds.
 * @returns A debounced version of the provided function.
 * @example
 * const debouncedFunction = useDebounce((value) => {
 *   console.log(value);
 * }, 300);
 * debouncedFunction('Hello'); // Will log 'Hello' after 300ms if not called again within that time.
 */
export const useDebounce = <T extends unknown[]>(
  callback: (...args: T) => void,
  delay: number = DEBOUNCE_DELAY,
) => {
  const timeoutRef = useRef<number | null>(null)
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  /**
   * Cancels any pending debounced function calls.
   */
  const cancel = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  /**
   * The debounced function that delays the execution of the callback.
   */
  const debounceFn = useCallback(
    (...args: T) => {
      cancel()
      timeoutRef.current = window.setTimeout(
        () => callbackRef.current(...args),
        delay,
      )
    },
    [cancel, delay],
  )

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  useEffect(() => cancel, [cancel])

  return debounceFn
}
