import { X_AUTH_TOKEN } from 'shared/utils/index'
import { PageKey, FormName, AccountStatus } from 'utils/index'
import { removeLocalItem, navigateTo } from 'client/helpers/index'
import { getStore } from 'client/store/index'

import {
  storeUser,
  storeAuthToken,
  resetQuestionsData,
  resetFormState,
  setCurrentAccountStatus,
} from 'client/store/actions/index'

export default () => {
  //
  const { dispatch } = getStore()

  removeLocalItem(X_AUTH_TOKEN)
  dispatch(storeUser(null))
  dispatch(storeAuthToken(null))
  dispatch(resetQuestionsData())
  dispatch(resetFormState(FormName.BrowseQuestionsForm))
  dispatch(setCurrentAccountStatus(AccountStatus.UNKNOWN))
  navigateTo(PageKey.AuthPage)
}
