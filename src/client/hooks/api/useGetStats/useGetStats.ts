import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath } from 'atw-shared/utils'
import { getStore } from 'client/store'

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
    const res = await fetch(url)
    const body = await res.json()

    if (!res.ok) {
      return Promise.reject(body)
    }

    return body
  }

  return useQuery<GetStatsData>([url], getStats, {
    refetchInterval: 1000 * 60 * 10,
  })
}
