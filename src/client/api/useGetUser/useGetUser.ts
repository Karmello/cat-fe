import { useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useQuery } from '@tanstack/react-query'
import qs from 'qs'

import { ApiUrlPath, X_AUTH_TOKEN, IUser, AppMsg } from 'atw-shared/utils'
import { useLocalStorage, useAppRequest, useSnackBar } from 'client/hooks'
import { State } from 'client/utils'

type TData = {
  data: {
    count: {
      questions: number
      answers: number
    }
    user: IUser
  }
}

type TError = {
  msg: AppMsg
}

type Args = {
  onError: (err: TError) => void
}

export default ({ onError }: Args) => {
  const { displayRequestTimeoutError } = useSnackBar()
  const { getAbortController, fetch } = useAppRequest(displayRequestTimeoutError)
  const { search } = useLocation()
  const { getLocalAuthUser } = useLocalStorage()
  const { API_PATH } = useSelector((state: State) => state.environment)

  const url = API_PATH + ApiUrlPath.User
  const { _id } = qs.parse(search.substring(1))

  const getUser = async () => {
    const token = getLocalAuthUser().token

    const abortController = getAbortController(25)

    const res = await fetch(url + '?' + new URLSearchParams({ _id: String(_id) }), {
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

  return useQuery<TData, TError>([url, _id], getUser, {
    enabled: false,
    cacheTime: 0,
    onError,
  })
}
