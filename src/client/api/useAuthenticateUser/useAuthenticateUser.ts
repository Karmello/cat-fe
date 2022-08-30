import { useMutation } from '@tanstack/react-query'
import { useDispatch } from 'react-redux'

import { ApiUrlPath, X_AUTH_TOKEN, IUser, Filter, AccountStatus } from 'atw-shared/utils'
import { FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useApiDataMapper } from 'client/hooks'

import {
  setAuthToken,
  setUser,
  setAccountStatus,
  setFormState,
  resetFormState,
  setSettingsPageTab,
} from 'client/store/actions'

export default () => {
  const dispatch = useDispatch()
  const { getAccountStatus } = useApiDataMapper()

  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.UserAuthenticate

  const authenticateUser = async (): Promise<IUser> => {
    const { dispatch, getState } = getStore()
    const { getItem, setItem, removeItem } = useLocalStorage()

    const token = getItem(X_AUTH_TOKEN)
    const authFormValues = getState().form[FormName.AuthenticationForm]

    await new Promise(resolve => setTimeout(resolve, authFormValues ? 500 : 2000))

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      body: JSON.stringify(authFormValues),
    })

    const body = (await res.json()) as IUser

    if (res.ok) {
      const token = res.headers.get(X_AUTH_TOKEN)
      dispatch(setAuthToken(token))
      setItem(X_AUTH_TOKEN, token)

      return body
    } else {
      dispatch(setAuthToken(null))
      removeItem(X_AUTH_TOKEN)
      return Promise.reject(body)
    }
  }

  return useMutation<IUser>([url], authenticateUser, {
    onSuccess: (data: IUser) => {
      dispatch(setUser(data))
      dispatch(setAccountStatus(getAccountStatus(data)))
      dispatch(
        setFormState(FormName.BrowseQuestionsForm, {
          filter: Filter.NotAnswered,
        })
      )
    },
    onError: () => {
      dispatch(setUser(null))
      dispatch(setAuthToken(null))
      dispatch(resetFormState(FormName.BrowseQuestionsForm))
      dispatch(resetFormState(FormName.AuthenticationForm))
      dispatch(setSettingsPageTab(1))
      dispatch(setAccountStatus(AccountStatus.UNKNOWN))
    },
  })
}
