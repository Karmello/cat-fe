import { useLocation } from 'react-router-dom'
import { useQuery, QueryFunctionContext } from '@tanstack/react-query'
import qs from 'qs'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'

type GetUserData = {
  count: {
    questions: number
    answers: number
  }
  user: IUser
}

const getUser = async (context: QueryFunctionContext): Promise<GetUserData> => {
  const { getItem } = useLocalStorage()

  const url = String(context.queryKey[0])
  const userId = String(context.queryKey[1])
  const token = getItem(X_AUTH_TOKEN)

  const res = await fetch(url + '?' + new URLSearchParams({ _id: userId }), {
    headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
  })

  await new Promise(resolve => setTimeout(resolve, 500))

  const body = (await res.json()) as GetUserData

  if (res.ok) {
    return body
  } else {
    return Promise.reject(body)
  }
}

export default () => {
  const { search } = useLocation()
  const { API_PATH } = getStore().getState().environment
  const key = API_PATH + ApiUrlPath.User

  const { _id } = qs.parse(search.substring(1))

  return useQuery<GetUserData>([key, _id], getUser, {
    enabled: false,
    keepPreviousData: true,
  })
}
