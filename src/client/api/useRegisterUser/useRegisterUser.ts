import { useMutation } from '@tanstack/react-query'
import { Error } from 'mongoose'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { getAbortController } from 'client/helpers'

type TData = {
  user: IUser
}

type TError = {
  valErr: Record<string, Error.ValidatorError>
}

type Args = {
  onSuccess: (data: TData) => void
  onError: (err: TError) => void
}

export default ({ onSuccess, onError }: Args) => {
  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.User

  const registerUser = async () => {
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
      const token = res.headers.get(X_AUTH_TOKEN)
      setItem(X_AUTH_TOKEN, token)
      const body = (await res.json()) as TData
      return Promise.resolve(body)
    } else {
      const err = (await res.json()) as TError
      return Promise.reject(err)
    }
  }

  return useMutation<TData, TError>(registerUser, {
    onSuccess,
    onError,
  })
}
