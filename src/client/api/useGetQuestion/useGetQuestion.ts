import { useQuery } from '@tanstack/react-query'
import { useLocation } from 'react-router-dom'
import qs from 'qs'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, AppMsg } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { ModalName } from 'client/utils'
import { getAbortController } from 'client/helpers/http'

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

export default (args?: Args) => {
  const { environment, modal } = getStore().getState()
  const url = environment.API_PATH + ApiUrlPath.Question

  const { search } = useLocation()
  const { questionId } = modal[ModalName.QuestionModal]
  const { _id } = qs.parse(search.substring(1))

  const getQuestion = async () => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 350))
    const abortController = getAbortController(25)

    const res = await fetch(
      url +
        '?' +
        new URLSearchParams({
          _id: String(questionId || _id),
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

  return useQuery<TData, TError>([url, questionId || _id], getQuestion, {
    enabled: false,
    cacheTime: 0,
    onError: args?.onError,
  })
}
