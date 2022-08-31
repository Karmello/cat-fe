import { useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import qs from 'qs'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useSnackBar } from 'client/hooks'

type GetUserData = {
  count: {
    questions: number
    answers: number
  }
  user: IUser
}

export default () => {
  const { search } = useLocation()
  const { displayNoSuchUserError, displaySomethingWentWrongError } = useSnackBar()
  const { API_PATH } = getStore().getState().environment

  const url = API_PATH + ApiUrlPath.User
  const { _id } = qs.parse(search.substring(1))

  const getUser = async (): Promise<GetUserData> => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 500))

    const res = await fetch(url + '?' + new URLSearchParams({ _id: String(_id) }), {
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
    })

    if (res.ok) {
      const body = (await res.json()) as GetUserData
      return body
    } else {
      if (res.status === 404) {
        displayNoSuchUserError()
      } else {
        displaySomethingWentWrongError()
      }
      return Promise.reject()
    }
  }

  return useQuery<GetUserData>([url, _id], getUser, {
    enabled: false,
    keepPreviousData: true,
  })
}
