import { useMutation } from '@tanstack/react-query'
import { useSelector } from 'react-redux'

import { ApiUrlPath, X_AUTH_TOKEN, IUser, AppMsg } from 'atw-shared/utils'
import { AuthenticationFormValues, State } from 'client/utils'
import { useLocalStorage, useAppRequest, useSnackBar } from 'client/hooks'

type TData = {
  user: IUser
}

type TError = {
  msg: AppMsg
}

type TVariables = {
  credentials?: AuthenticationFormValues
  token?: string
}

type Args = {
  authType: 'TOKEN' | 'CREDENTIALS'
  onSuccess: (data: TData) => void
  onError: (err: TError) => void
}

export default ({ authType, onSuccess, onError }: Args) => {
  const { displayRequestTimeoutError } = useSnackBar()
  const { getAbortController, fetch } = useAppRequest(displayRequestTimeoutError, 1000)
  const { setLocalAuthUser, removeLocalAuthUser } = useLocalStorage()
  const { API_PATH } = useSelector((state: State) => state.environment)

  const url = API_PATH + ApiUrlPath.UserAuthenticate

  const authenticateUser = async ({ credentials, token = '' }: TVariables) => {
    const abortController = getAbortController(25)

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token },
      body: credentials ? JSON.stringify(credentials) : null,
      signal: abortController.signal,
    })

    abortController.clear()

    if (res.ok) {
      const token = res.headers.get(X_AUTH_TOKEN)
      const body = (await res.json()) as TData
      setLocalAuthUser({ id: body.user._id.toString(), token })
      return Promise.resolve(body)
    } else {
      removeLocalAuthUser()
      const err = (await res.json()) as TError
      return Promise.reject(err)
    }
  }

  return useMutation<TData, TError, TVariables>([url, authType], authenticateUser, {
    onSuccess,
    onError,
  })
}
