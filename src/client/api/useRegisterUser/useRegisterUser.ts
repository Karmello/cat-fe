import { useMutation } from '@tanstack/react-query'
import { Error } from 'mongoose'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { RegisterFormValues } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useAppRequest, useSnackBar } from 'client/hooks'

type TData = {
  user: IUser
}

type TError = {
  valErr: Record<string, Error.ValidatorError>
}

type TVariables = RegisterFormValues

type Args = {
  onSuccess: (data: TData) => void
  onError: (err: TError) => void
}

export default ({ onSuccess, onError }: Args) => {
  const { displayRequestTimeoutError } = useSnackBar()
  const { getAbortController, fetch } = useAppRequest(displayRequestTimeoutError)
  const { setItem } = useLocalStorage()
  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.User

  const registerUser = async (formValues: TVariables) => {
    const abortController = getAbortController(25)

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formValues),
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

  return useMutation<TData, TError, TVariables>(registerUser, {
    onSuccess,
    onError,
  })
}
