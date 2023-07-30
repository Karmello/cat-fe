const MIN_REQ_TIME_MS = 300

const useAppRequest = (
  displayRequestTimeoutError: () => void,
  minReqTimeMs = MIN_REQ_TIME_MS
) => {
  const getAbortController = (
    timeout: number // in seconds
  ): {
    signal: AbortSignal
    clear: () => void
  } => {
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

    if (Date.now() - timestamp < minReqTimeMs) {
      await new Promise(resolve =>
        setTimeout(resolve, minReqTimeMs - (Date.now() - timestamp))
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
