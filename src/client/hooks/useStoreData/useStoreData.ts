import { useSelector } from 'react-redux'

import { AccountStatus, IUser, Filter, X_AUTH_TOKEN } from 'atw-shared/utils'
import { State, FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useApiDataMapper, useLocalStorage } from 'client/hooks'

import {
  setUser,
  setNewQuestion,
  setFormState,
  setAccountStatus,
  resetFormState,
  setSettingsPageTab,
} from 'client/store/actions'

const useStoreData = () => useSelector((state: State) => state)

export const isAccountConfirmed = () => {
  const {
    app: { accountStatus },
  } = getStore().getState()

  const allowed = [AccountStatus.CONFIRMED, AccountStatus.FREE, AccountStatus.PAID]
  return allowed.includes(accountStatus)
}

export const isAccountFull = () => {
  const {
    app: { accountStatus },
  } = getStore().getState()

  const allowed = [AccountStatus.FREE, AccountStatus.PAID]
  return allowed.includes(accountStatus)
}

export const isLoggedIn = (): boolean => {
  const {
    api: { user },
  } = getStore().getState()
  return Boolean(user)
}

export const setLoggedIn = (user: IUser) => {
  const { dispatch } = getStore()
  const { getAccountStatus } = useApiDataMapper()
  dispatch(setUser(user))
  dispatch(setAccountStatus(getAccountStatus(user)))

  if (user.config.confirmed) {
    dispatch(
      setFormState(FormName.BrowseQuestionsForm, {
        filter: Filter.NotAnswered,
      })
    )
  }
}

export const setLoggedOut = () => {
  const { removeItem } = useLocalStorage()
  const { dispatch } = getStore()
  removeItem(X_AUTH_TOKEN)
  dispatch(setUser(null))
  dispatch(setNewQuestion(null))
  dispatch(resetFormState(FormName.BrowseQuestionsForm))
  dispatch(resetFormState(FormName.AuthenticationForm))
  dispatch(setSettingsPageTab(1))
  dispatch(setAccountStatus(AccountStatus.UNKNOWN))
}

export default useStoreData
