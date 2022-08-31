import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useSnackBar } from 'client/hooks'
import { getAbortController } from 'client/helpers'

export default () => {
  const { displayCustomError, displaySomethingWentWrongError } = useSnackBar()

  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.UserAuthenticate

  const authenticateUser = async (): Promise<IUser> => {
    const { getState } = getStore()
    const { getItem, setItem, removeItem } = useLocalStorage()

    const token = getItem(X_AUTH_TOKEN)
    const authFormValues = getState().form[FormName.AuthenticationForm]

    await new Promise(resolve => setTimeout(resolve, authFormValues ? 500 : 2000))

    const abortController = getAbortController(25)

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      body: JSON.stringify(authFormValues),
      signal: abortController.signal,
    })

    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as IUser
      const token = res.headers.get(X_AUTH_TOKEN)
      setItem(X_AUTH_TOKEN, token)
      return body
    } else {
      removeItem(X_AUTH_TOKEN)
      if (res.status === 401) {
        const err = await res.json()
        displayCustomError(err)
        return Promise.reject(err)
      } else {
        displaySomethingWentWrongError()
        return Promise.reject()
      }
    }
  }

  return useMutation<IUser>([url], authenticateUser)
}
