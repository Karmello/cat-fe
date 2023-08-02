import { useQuery } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, Filter, AppMsg } from 'atw-shared/utils'
import { useLocalStorage, useAppRequest, useSnackBar } from 'client/hooks'
import { State } from 'client/utils'

type TData = {
  count: number
  data: IQuestion[]
}

type TError = {
  msg: AppMsg
}

type Args = {
  onError: (err: TError) => void
}

const TEN_MINUTES = 1000 * 60 * 10

export default (args?: Args) => {
  const { displayRequestTimeoutError } = useSnackBar()
  const { getAbortController, fetch } = useAppRequest(displayRequestTimeoutError)
  const { getLocalAuthUser } = useLocalStorage()
  const { pathname } = useLocation()
  const { API_PATH } = useSelector((state: State) => state.environment)
  const isQuestionModalOpen = useSelector(
    (state: State) => state.modal.QUESTION_MODAL.open
  )

  const url = API_PATH + ApiUrlPath.Questions

  const getTopQuestions = async () => {
    const token = getLocalAuthUser().token

    const abortController = getAbortController(25)

    const res = await fetch(
      url +
        '?' +
        new URLSearchParams({
          filter: Filter.Top,
        }),
      {
        headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
        signal: abortController.signal,
      }
    )

    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as TData
      return Promise.resolve(body)
    } else {
      const err = (await res.json()) as TError
      return Promise.reject(err)
    }
  }

  return useQuery<TData, TError>([url, Filter.Top], getTopQuestions, {
    enabled: pathname === '/home' && !isQuestionModalOpen,
    refetchInterval: TEN_MINUTES,
    refetchIntervalInBackground: true,
    staleTime: TEN_MINUTES,
    onError: args?.onError,
  })
}
