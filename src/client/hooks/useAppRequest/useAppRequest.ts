import { useSnackBar } from 'client/hooks'

const MIN_REQ_TIME_MS = 200

const useAppRequest = () => {
  const getAbortController = (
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

  const fetch = async (
    input: RequestInfo | URL,
    init?: RequestInit
  ): Promise<Response> => {
    const timestamp = Date.now()

    const res = await global.fetch(input, init)

    if (Date.now() - timestamp < MIN_REQ_TIME_MS) {
      await new Promise(resolve =>
        setTimeout(resolve, MIN_REQ_TIME_MS - (Date.now() - timestamp))
      )
    }

    return res
  }

  return {
    getAbortController,
    fetch,
  }
}

export default useAppRequest
