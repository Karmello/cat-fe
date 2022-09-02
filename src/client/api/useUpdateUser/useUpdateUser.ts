import { useMutation } from '@tanstack/react-query'
import { Error } from 'mongoose'

import { ApiUrlPath, X_AUTH_TOKEN, IUser, AppMsg } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { UpdateUserDetailsFormValues } from 'client/utils'
import { getAbortController } from 'client/helpers/http'

type TData = {
  user: IUser
  msg: AppMsg
}

type TError = {
  msg: AppMsg
  valErr: { [field: string]: Error.ValidatorError }
}

type TVariables = UpdateUserDetailsFormValues

type Args = {
  onSuccess: (data: TData) => void
  onError: (err: TError) => void
}

export default ({ onSuccess, onError }: Args) => {
  const { environment } = getStore().getState()
  const url = environment.API_PATH + ApiUrlPath.User

  const updateUser = async (formValues: TVariables): Promise<TData> => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 200))

    const abortController = getAbortController(25)

    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      body: JSON.stringify(formValues),
      signal: abortController.signal,
    })

    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as TData
      return Promise.resolve(body)
    } else {
      const err = (await res.json()) as TError
      return Promise.reject(err)
    }
  }

  return useMutation<TData, TError, TVariables>(updateUser, {
    onSuccess,
    onError,
  })
}
