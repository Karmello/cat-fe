import { useQuery, QueryFunctionContext } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, Filter } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'

type GetQuestionsData = {
  count: number
  data: IQuestion[]
}

const getQuestions = async (context: QueryFunctionContext): Promise<GetQuestionsData> => {
  const { getItem } = useLocalStorage()

  const url = String(context.queryKey[0])
  const token = getItem(X_AUTH_TOKEN)

  const res = await fetch(
    url +
      '?' +
      new URLSearchParams({
        filter: Filter.Top,
      }),
    {
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
    }
  )

  await new Promise(resolve => setTimeout(resolve, 500))

  const body = (await res.json()) as GetQuestionsData

  if (res.ok) {
    return body
  } else {
    return Promise.reject(body)
  }
}

export default () => {
  const { API_PATH } = getStore().getState().environment
  const key = API_PATH + ApiUrlPath.Questions

  return useQuery<GetQuestionsData>([key, Filter.Top], getQuestions, {
    refetchInterval: 1000 * 60 * 10,
  })
}
