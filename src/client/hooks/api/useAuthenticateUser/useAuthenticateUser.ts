import { useQuery, QueryFunctionContext } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'

import { storeAuthToken } from 'client/store/actions'

const authenticateUser = async (context: QueryFunctionContext): Promise<IUser> => {
  const { dispatch, getState } = getStore()
  const { getItem, setItem } = useLocalStorage()

  const url = String(context.queryKey[0])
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

type Args = {
  authType: 'TOKEN' | 'CREDENTIALS'
  onSuccess: (data: IUser) => void
  onError: (err) => void
}

export default ({ authType, onSuccess, onError }: Args) => {
  const { API_PATH } = getStore().getState().environment
  const key = API_PATH + ApiUrlPath.UserAuthenticate

  return useQuery<IUser>([key, authType], authenticateUser, {
    enabled: false,
    onSuccess,
    onError,
  })
}
