import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'

export default () => {
  const { API_PATH } = getStore().getState().environment

  const url = API_PATH + ApiUrlPath.UserActivationLink

  const getActivationLink = async (): Promise<unknown> => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 500))

    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
    })

    const body = await res.json()

    if (res.ok) {
      return body
    } else {
      return Promise.reject(body)
    }
  }

  return useQuery([url], getActivationLink, {
    enabled: false,
  })
}
