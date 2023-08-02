import { useMutation } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import { Error } from 'mongoose'

import { ApiUrlPath, X_AUTH_TOKEN, IUser, AppMsg } from 'atw-shared/utils'
import { useLocalStorage, useAppRequest, useSnackBar } from 'client/hooks'
import { State, UpdateUserDetailsFormValues } from 'client/utils'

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
  const { displayRequestTimeoutError } = useSnackBar()
  const { getAbortController, fetch } = useAppRequest(displayRequestTimeoutError)
  const { getLocalAuthUser } = useLocalStorage()
  const { API_PATH } = useSelector((state: State) => state.environment)

  const url = API_PATH + ApiUrlPath.User

  const updateUser = async (formValues: TVariables): Promise<TData> => {
    const token = getLocalAuthUser().token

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
