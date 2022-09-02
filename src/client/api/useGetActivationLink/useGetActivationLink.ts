import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, AppMsgCode, AppMsgType, X_AUTH_TOKEN } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { getAbortController } from 'client/helpers/http'

type GetActivationLinkData = {
  code: AppMsgCode
  message: string
  type: AppMsgType
}

export default ({ onSuccess, onError }) => {
  const { API_PATH } = getStore().getState().environment

  const url = API_PATH + ApiUrlPath.UserActivationLink

  const getActivationLink = async (): Promise<GetActivationLinkData> => {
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
      const body = (await res.json()) as GetActivationLinkData
      return Promise.resolve(body)
    } else {
      const err = await res.json()
      return Promise.reject(err)
    }
  }

  return useQuery<GetActivationLinkData>([url], getActivationLink, {
    enabled: false,
    cacheTime: 0,
    onSuccess,
    onError,
  })
}
