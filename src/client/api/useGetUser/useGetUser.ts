import { useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import qs from 'qs'

import { ApiUrlPath, X_AUTH_TOKEN, IUser, AppMsg } from 'cat-shared/utils'
import { fetch, getAbortController, getLocalAuthUser } from 'client/services'

export type TGetUserData = {
  data: {
    count: {
      questionsTotal: number
      questionsByUser: number
      answersStats: {
        category: string
        count: number
        correctCount: number
      }[]
    }
    user: IUser
  }
}

type TError = {
  msg: AppMsg
}

type TArgs = {
  userId: string
}

export default (args?: TArgs) => {
  const { search } = useLocation()

  const _id = args?.userId || qs.parse(search.substring(1))._id

  const getUser = async () => {
    const token = getLocalAuthUser().token

    const abortController = getAbortController(25)

    const res = await fetch(
      ApiUrlPath.GetUser + '?' + new URLSearchParams({ _id: String(_id) }),
      {
        headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
        signal: abortController.signal,
      }
    )

    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as TGetUserData
      return Promise.resolve(body)
    } else {
      const err = (await res.json()) as TError
      return Promise.reject(err)
    }
  }

  return useQuery<TGetUserData, TError>({
    queryKey: [ApiUrlPath.GetUser, _id],
    queryFn: getUser,
    enabled: false,
    gcTime: 0,
  })
}
