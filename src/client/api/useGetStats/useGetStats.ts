import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { getAbortController } from 'client/helpers'

type GetStatsData = {
  count: {
    users: number
    questions: number
    answers: number
  }
}

export default () => {
  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.Stats

  const getStats = async (): Promise<GetStatsData> => {
    await new Promise(resolve => setTimeout(resolve, 500))

    const abortController = getAbortController(25)
    const res = await fetch(url, { signal: abortController.signal })

    abortController.clear()

    if (res.ok) {
      const body = await res.json()
      return Promise.resolve(body)
    } else {
      return Promise.reject()
    }
  }

  return useQuery<GetStatsData>([url], getStats, {
    refetchInterval: 1000 * 60 * 10,
  })
}
