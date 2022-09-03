import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, AppMsg } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { getAbortController } from 'client/helpers'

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

export default () => {
  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.Stats

  const getStats = async () => {
    await new Promise(resolve => setTimeout(resolve, 500))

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
    refetchInterval: 1000 * 60 * 10,
  })
}
