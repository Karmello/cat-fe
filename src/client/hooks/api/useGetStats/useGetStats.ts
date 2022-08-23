import { useQuery, QueryFunctionContext } from '@tanstack/react-query'

import { ApiUrlPath } from 'atw-shared/utils'
import { getStore } from 'client/store'

type GetStatsData = {
  count: {
    users: number
    questions: number
    answers: number
  }
}

const getStats = async (context: QueryFunctionContext): Promise<GetStatsData> => {
  const url = String(context.queryKey[0])

  const res = await fetch(url)
  const body = await res.json()

  await new Promise(resolve => setTimeout(resolve, 500))

  if (!res.ok) {
    return Promise.reject(body)
  }

  return body
}

export default () => {
  const { API_PATH } = getStore().getState().environment
  const key = API_PATH + ApiUrlPath.Stats

  return useQuery<GetStatsData>([key], getStats, {
    refetchInterval: 1000 * 60 * 10,
  })
}
