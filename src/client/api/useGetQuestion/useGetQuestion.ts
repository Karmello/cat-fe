import { useQuery } from '@tanstack/react-query'
import { useSelector, useDispatch } from 'react-redux'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, AppMsg } from 'atw-shared/utils'
import { toggleModal } from 'client/store/actions'
import { State, ModalName } from 'client/utils'

import {
  fetch,
  getAbortController,
  displaySnackBar,
  useLocalStorage,
} from 'client/services'

type TData = {
  count: number
  data: IQuestion[]
}

type TError = {
  msg: AppMsg
}

type Args = {
  questionId: string
  onError?: (err: TError) => void
}

export default (args: Args) => {
  const dispatch = useDispatch()
  const { getLocalAuthUser } = useLocalStorage()
  const { API_PATH } = useSelector((state: State) => state.environment)

  const url = API_PATH + ApiUrlPath.Question

  const getQuestion = async () => {
    const token = getLocalAuthUser().token

    const abortController = getAbortController(25)

    const res = await fetch(
      url +
        '?' +
        new URLSearchParams({
          _id: String(args.questionId),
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

  return useQuery<TData, TError>([url, args.questionId], getQuestion, {
    enabled: false,
    cacheTime: 0,
    keepPreviousData: true,
    // refetchInterval: 5000,
    onError: err => {
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
      if (err?.msg) {
        displaySnackBar(err.msg)
      }

      args.onError?.(err)
    },
  })
}
