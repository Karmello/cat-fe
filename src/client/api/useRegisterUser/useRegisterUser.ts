import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useSnackBar } from 'client/hooks'
import { getAbortController } from 'client/helpers'

export default () => {
  const { displaySomethingWentWrongError } = useSnackBar()
  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.User

  const registerUser = async (): Promise<IUser> => {
    const { getState } = getStore()
    const { setItem } = useLocalStorage()

    const registerFormValues = getState().form[FormName.RegistrationForm]

    await new Promise(resolve => setTimeout(resolve, 500))

    const abortController = getAbortController(25)

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registerFormValues),
      signal: abortController.signal,
    })

    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as IUser
      const token = res.headers.get(X_AUTH_TOKEN)
      setItem(X_AUTH_TOKEN, token)
      return body
    } else {
      if (res.status === 400) {
        const err = (await res.json()) as IUser
        return Promise.reject(err)
      } else {
        displaySomethingWentWrongError()
        return Promise.reject()
      }
    }
  }

  return useMutation<IUser>(registerUser)
}
