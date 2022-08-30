import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { FormName } from 'client/utils'
import { getStore } from 'client/store'
import { setAuthToken } from 'client/store/actions'
import { useLocalStorage } from 'client/hooks'

export default () => {
  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.UserAuthenticate

  const authenticateUser = async (): Promise<IUser> => {
    const { dispatch, getState } = getStore()
    const { getItem, setItem, removeItem } = useLocalStorage()

    const token = getItem(X_AUTH_TOKEN)
    const authFormValues = getState().form[FormName.AuthenticationForm]

    await new Promise(resolve => setTimeout(resolve, authFormValues ? 500 : 2000))

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      body: JSON.stringify(authFormValues),
    })

    const body = (await res.json()) as IUser

    if (res.ok) {
      const token = res.headers.get(X_AUTH_TOKEN)
      dispatch(setAuthToken(token))
      setItem(X_AUTH_TOKEN, token)

      return body
    } else {
      dispatch(setAuthToken(null))
      removeItem(X_AUTH_TOKEN)
      return Promise.reject(body)
    }
  }

  return useMutation<IUser>([url], authenticateUser)
}
