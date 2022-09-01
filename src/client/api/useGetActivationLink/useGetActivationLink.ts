import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { getAbortController } from 'client/helpers/http'

export default () => {
  const { API_PATH } = getStore().getState().environment

  const url = API_PATH + ApiUrlPath.UserActivationLink

  const getActivationLink = async (): Promise<boolean> => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 500))

    const abortController = getAbortController(25)

    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      signal: abortController.signal,
    })

    abortController.clear()

    if (res.ok) {
      return Promise.resolve(true)
    } else {
      return Promise.reject()
    }
  }

  return useQuery([url], getActivationLink, {
    enabled: false,
  })
}
