import { useSelector } from 'react-redux'

import { AccountStatus, IUser, Filter, X_AUTH_TOKEN } from 'atw-shared/utils'
import { State, FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useApiDataMapper, useLocalStorage } from 'client/hooks'

import {
  setUser,
  setFormState,
  setAccountStatus,
  setAuthToken,
  resetFormState,
  setSettingsPageTab,
} from 'client/store/actions'

const useStoreData = () => useSelector((state: State) => state)

export const canUserFetchQuestionDetails = () => {
  const {
    app: { currentAccountStatus },
  } = getStore().getState()

  const allowed = [AccountStatus.CONFIRMED, AccountStatus.FREE, AccountStatus.PAID]
  return allowed.includes(currentAccountStatus)
}

export const canUserCreateAnswer = () => {
  const {
    app: { currentAccountStatus },
  } = getStore().getState()

  const allowed = [AccountStatus.CONFIRMED, AccountStatus.FREE, AccountStatus.PAID]
  return allowed.includes(currentAccountStatus)
}

export const canUserCreateQuestion = () => {
  const {
    app: { currentAccountStatus },
  } = getStore().getState()

  const allowed = [AccountStatus.FREE, AccountStatus.PAID]
  return allowed.includes(currentAccountStatus)
}

export const setLoggedIn = (user: IUser) => {
  const { dispatch } = getStore()
  const { getAccountStatus } = useApiDataMapper()
  dispatch(setUser(user))
  dispatch(setAccountStatus(getAccountStatus(user)))
  dispatch(
    setFormState(FormName.BrowseQuestionsForm, {
      filter: Filter.NotAnswered,
    })
  )
}

export const setLoggedOut = () => {
  const { removeItem } = useLocalStorage()
  const { dispatch } = getStore()
  removeItem(X_AUTH_TOKEN)
  dispatch(setUser(null))
  dispatch(setAuthToken(null))
  dispatch(resetFormState(FormName.BrowseQuestionsForm))
  dispatch(resetFormState(FormName.AuthenticationForm))
  dispatch(setSettingsPageTab(1))
  dispatch(setAccountStatus(AccountStatus.UNKNOWN))
}

export default useStoreData
