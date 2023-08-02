import { useMutation } from '@tanstack/react-query'
import { useSelector } from 'react-redux'

import { ApiUrlPath, AppMsg, X_AUTH_TOKEN } from 'atw-shared/utils'
import { useLocalStorage, useAppRequest, useSnackBar } from 'client/hooks'
import { State } from 'client/utils'

type TData = {
  msg: AppMsg
}

type TError = {
  msg: AppMsg
}

type TVariables = {
  questionId: string
}

type Args = {
  onSuccess: (data: TData) => void
  onError: (err: TError) => void
}

export default ({ onSuccess, onError }: Args) => {
  const { displayRequestTimeoutError } = useSnackBar()
  const { getAbortController, fetch } = useAppRequest(displayRequestTimeoutError)
  const { getLocalAuthUser } = useLocalStorage()
  const { API_PATH } = useSelector((state: State) => state.environment)

  const url = API_PATH + ApiUrlPath.Question

  const terminateQuestion = async ({ questionId }: TVariables) => {
    const token = getLocalAuthUser().token

    const abortController = getAbortController(25)

    const res = await fetch(
      url +
        '?' +
        new URLSearchParams({
          _id: String(questionId),
        }),
      {
        method: 'PUT',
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

  return useMutation<TData, TError, TVariables>(terminateQuestion, {
    onSuccess,
    onError,
  })
}
