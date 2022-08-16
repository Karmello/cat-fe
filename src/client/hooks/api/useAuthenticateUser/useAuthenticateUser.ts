import { useQuery, QueryFunctionContext } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IUser, Filter, AccountStatus } from 'atw-shared/utils'
import { FormName, PageKey } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useApiDataMapper, usePage } from 'client/hooks'

import {
  storeUser,
  storeAuthToken,
  setCurrentAccountStatus,
  storeFormState,
  resetQuestionsData,
  resetFormState,
  switchSettingsPageTab,
} from 'client/store/actions'

export const handleError = () => {
  const { dispatch } = getStore()
  const { removeItem } = useLocalStorage()
  const { navigateTo } = usePage()

  removeItem(X_AUTH_TOKEN)
  dispatch(storeUser(null))
  dispatch(storeAuthToken(null))
  dispatch(resetQuestionsData())
  dispatch(resetFormState(FormName.BrowseQuestionsForm))
  dispatch(resetFormState(FormName.AuthenticationForm))
  dispatch(switchSettingsPageTab(1))
  dispatch(setCurrentAccountStatus(AccountStatus.UNKNOWN))
  navigateTo(PageKey.AuthPage)
}

const authenticateUser = async (context: QueryFunctionContext): Promise<IUser> => {
  const { dispatch, getState } = getStore()
  const { getItem, setItem } = useLocalStorage()
  const { getAccountStatus } = useApiDataMapper()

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
    handleError()
    return Promise.reject(body)
  }
}

type Args = {
  authType: 'TOKEN' | 'CREDENTIALS'
  onSuccess: () => void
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
