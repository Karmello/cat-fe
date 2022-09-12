import { useQuery } from '@tanstack/react-query'
import { useLocation } from 'react-router-dom'

import { ApiUrlPath, AppMsg } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { ModalName } from 'client/utils'
import { useAppRequest, useSnackBar } from 'client/hooks'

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
  const { displayRequestTimeoutError } = useSnackBar()
  const { getAbortController, fetch } = useAppRequest(displayRequestTimeoutError)
  const { pathname } = useLocation()
  const { environment, modal } = getStore().getState()
  const url = environment.API_PATH + ApiUrlPath.Stats

  const getStats = async () => {
    const abortController = getAbortController(25)
    const res = await fetch(url, { signal: abortController.signal })
    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as TData
      return Promise.resolve(body)
    } else {
      const err = (await res.json()) as TError
      return Promise.reject(err)
    }
  }

  return useQuery<TData, TError>([url], getStats, {
    enabled: pathname === '/home' && !modal[ModalName.QuestionModal].open,
    refetchInterval: TEN_MINUTES,
    refetchIntervalInBackground: true,
    staleTime: TEN_MINUTES,
  })
}
