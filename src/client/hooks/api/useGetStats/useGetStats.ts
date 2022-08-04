import { useQuery, QueryFunctionContext } from '@tanstack/react-query'

import { ApiUrlPath } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { api } from 'client/http'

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

  if (!res.ok) {
    console.log('rejecting')
    return Promise.reject(res.json())
  }

  return res.json()
}

export default () => {
  const { API_PATH } = getStore().getState().environment
  const key = API_PATH + ApiUrlPath.Stats

  return useQuery<GetStatsData>([key], getStats, {
    refetchInterval: 300000,
  })
}
