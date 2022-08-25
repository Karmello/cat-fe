import { useQuery, QueryFunctionContext } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'

const unfollowQuestion = async (context: QueryFunctionContext): Promise<unknown> => {
  const { getItem } = useLocalStorage()
  const token = getItem(X_AUTH_TOKEN)

  const [url, questionId] = context.queryKey

  await new Promise(resolve => setTimeout(resolve, 200))

  const res = await fetch(
    url +
      '?' +
      new URLSearchParams({
        _id: String(questionId),
      }),
    {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
    }
  )

  const body = await res.json()

  if (res.ok) {
    return body
  } else {
    return Promise.reject(body)
  }
}

export default (questionId: string) => {
  const { environment } = getStore().getState()
  const key = environment.API_PATH + ApiUrlPath.Follow

  return useQuery<unknown>([key, questionId], unfollowQuestion, {
    enabled: false,
    cacheTime: 0,
  })
}
