import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, AppMsg, X_AUTH_TOKEN } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { getAbortController } from 'client/helpers/http'

type TData = {
  msg: AppMsg
}

type TError = {
  msg: AppMsg
}

type Args = {
  onSuccess: (data: TData) => void
  onError: (err: TError) => void
}

export default ({ onSuccess, onError }: Args) => {
  const { API_PATH } = getStore().getState().environment

  const url = API_PATH + ApiUrlPath.UserDeactivationLink

  const getDeactivationLink = async () => {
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
      const body = (await res.json()) as TData
      return Promise.resolve(body)
    } else {
      const err = (await res.json()) as TError
      return Promise.reject(err)
    }
  }

  return useQuery<TData, TError>([url], getDeactivationLink, {
    enabled: false,
    cacheTime: 0,
    onSuccess,
    onError,
  })
}
