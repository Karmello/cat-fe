import { useMutation } from '@tanstack/react-query'
import { useDispatch } from 'react-redux'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { FormName, AppSnackBarType } from 'client/utils'
import { getStore } from 'client/store'
import { toggleSnackBar } from 'client/store/actions'
import { useLocalStorage } from 'client/hooks'
import { getAbortController } from 'client/helpers'

export default () => {
  const dispatch = useDispatch()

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
        dispatch(toggleSnackBar(AppSnackBarType.Error, err))
        return Promise.reject(err)
      } else {
        dispatch(toggleSnackBar(AppSnackBarType.Error, res.statusText))
        return Promise.reject(res.statusText)
      }
    }
  }

  return useMutation<IUser>([url], authenticateUser)
}
