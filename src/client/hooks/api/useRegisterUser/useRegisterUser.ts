import { useQuery, QueryFunctionContext } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IUser, Filter } from 'atw-shared/utils'
import { FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useApiDataMapper } from 'client/hooks'

import {
  storeUser,
  storeAuthToken,
  setCurrentAccountStatus,
  storeFormState,
} from 'client/store/actions'

const registerUser = async (context: QueryFunctionContext): Promise<IUser> => {
  const { dispatch, getState } = getStore()
  const { setItem } = useLocalStorage()
  const { getAccountStatus } = useApiDataMapper()

  const url = String(context.queryKey[0])
  const registerFormValues = getState().form[FormName.RegistrationForm]

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(registerFormValues),
  })

  await new Promise(resolve => setTimeout(resolve, 500))

  const body = (await res.json()) as IUser

  if (res.ok) {
    const token = res.headers.get(X_AUTH_TOKEN)
    const accountStatus = getAccountStatus(body)

    dispatch(storeUser(body))
    dispatch(storeAuthToken(token))
    dispatch(setCurrentAccountStatus(accountStatus))
    dispatch(
      storeFormState(FormName.BrowseQuestionsForm, {
        filter: Filter.NotAnswered,
      })
    )
    setItem(X_AUTH_TOKEN, token)

    return body
  } else {
    return Promise.reject(body)
  }
}

type Args = {
  onSuccess: () => void
  onError: (err) => void
}

export default ({ onSuccess, onError }: Args) => {
  const { API_PATH } = getStore().getState().environment
  const key = API_PATH + ApiUrlPath.User

  return useQuery<IUser>([key], registerUser, {
    enabled: false,
    onSuccess,
    onError,
  })
}
