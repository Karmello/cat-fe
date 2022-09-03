import { useSnackBar } from 'client/hooks'

export const getAbortController = (
  timeout: number // in seconds
): {
  signal: AbortSignal
  clear: () => void
} => {
  const { displayRequestTimeoutError } = useSnackBar()
  const controller = new AbortController()

  controller.signal.addEventListener('abort', () => {
    displayRequestTimeoutError()
  })

  const timeoutId = setTimeout(() => {
    controller.abort()
    clearTimeout(timeoutId)
  }, timeout * 1000)

  return {
    signal: controller.signal,
    clear: () => {
      clearTimeout(timeoutId)
    },
  }
}
