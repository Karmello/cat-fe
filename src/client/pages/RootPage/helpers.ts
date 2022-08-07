import { X_AUTH_TOKEN, AccountStatus } from 'atw-shared/utils'
import { PageKey, FormName } from 'client/utils'
import { navigateTo } from 'client/helpers'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'

import {
  storeUser,
  storeAuthToken,
  resetQuestionsData,
  resetFormState,
  setCurrentAccountStatus,
  switchSettingsPageTab,
} from 'client/store/actions'

export const handleLogout = () => {
  const { dispatch } = getStore()
  const { removeItem } = useLocalStorage()

  removeItem(X_AUTH_TOKEN)
  dispatch(storeUser(null))
  dispatch(storeAuthToken(null))
  dispatch(resetQuestionsData())
  dispatch(resetFormState(FormName.BrowseQuestionsForm))
  dispatch(switchSettingsPageTab(1))
  dispatch(setCurrentAccountStatus(AccountStatus.UNKNOWN))
  navigateTo(PageKey.AuthPage)
}
