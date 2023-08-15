import { useQuery } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'

import { ApiUrlPath, AppMsg } from 'atw-shared/utils'
import { State } from 'client/utils'
import { fetch, getAbortController } from 'client/services'

type TData = {
  count: {
    users: number
    questions: number
    answers: number
  }
}

type TError = {
  msg: AppMsg
}

const TEN_MINUTES = 1000 * 60 * 10

export default () => {
  const { pathname } = useLocation()

  const isQuestionModalOpen = useSelector(
    (state: State) => state.modal.QUESTION_MODAL.open
  )

  const getStats = async () => {
    const abortController = getAbortController(25)
    const res = await fetch(ApiUrlPath.GetStats, { signal: abortController.signal })
    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as TData
      return Promise.resolve(body)
    } else {
      const err = (await res.json()) as TError
      return Promise.reject(err)
    }
  }

  return useQuery<TData, TError>([ApiUrlPath.GetStats], getStats, {
    enabled: pathname === '/home' && !isQuestionModalOpen,
    refetchInterval: TEN_MINUTES,
    refetchIntervalInBackground: true,
    staleTime: TEN_MINUTES,
  })
}
