import { useQuery } from '@tanstack/react-query'
import { useSelector } from 'react-redux'

import { ApiUrlPath, X_AUTH_TOKEN, AppMsg } from 'atw-shared/utils'
import { State } from 'client/utils'
import { useLocalStorage, useAppRequest, useSnackBar } from 'client/hooks'

type TData = {
  data: string[]
}

type TError = {
  msg: AppMsg
}

type Args = {
  onSuccess?: (data: TData) => void
  onError?: (err: TError) => void
}

export default (args: Args) => {
  const { displayRequestTimeoutError } = useSnackBar()
  const { getAbortController, fetch } = useAppRequest(displayRequestTimeoutError)
  const { getLocalAuthUser } = useLocalStorage()
  const { API_PATH } = useSelector((state: State) => state.environment)

  const url = API_PATH + ApiUrlPath.QuestionsRandom

  const getRandomQuestionsIds = async () => {
    const token = getLocalAuthUser().token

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

  return useQuery<TData, TError>([url], getRandomQuestionsIds, {
    enabled: false,
    cacheTime: 0,
    onSuccess: args.onSuccess,
    onError: args.onError,
  })
}
