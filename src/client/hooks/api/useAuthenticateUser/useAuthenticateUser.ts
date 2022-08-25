import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'

import { storeAuthToken } from 'client/store/actions'

type Args = {
  authType: 'TOKEN' | 'CREDENTIALS'
  onSuccess: (data: IUser) => void
  onError: (err) => void
}

export default ({ authType, onSuccess, onError }: Args) => {
  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.UserAuthenticate

  const authenticateUser = async (): Promise<IUser> => {
    const { dispatch, getState } = getStore()
    const { getItem, setItem } = useLocalStorage()

    const token = getItem(X_AUTH_TOKEN)
    const authFormValues = getState().form[FormName.AuthenticationForm]

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      body: JSON.stringify(authFormValues),
    })

    await new Promise(resolve => setTimeout(resolve, authFormValues ? 500 : 2000))

    const body = (await res.json()) as IUser

    if (res.ok) {
      const token = res.headers.get(X_AUTH_TOKEN)
      dispatch(storeAuthToken(token))
      setItem(X_AUTH_TOKEN, token)

      return body
    } else {
      return Promise.reject(body)
    }
  }

  return useQuery<IUser>([url, authType], authenticateUser, {
    enabled: false,
    onSuccess,
    onError,
  })
}
