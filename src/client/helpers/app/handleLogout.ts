import { X_AUTH_TOKEN, Filter, SortBy } from 'shared/utils/index'
import { PageKey, FormName, AccountStatus } from 'utils/index'
import { removeLocalItem, navigateTo } from 'client/helpers/index'
import { getStore } from 'client/store/index'

import {
  storeUser,
  storeAuthToken,
  resetQuestionsData,
  storeFormState,
  setCurrentAccountStatus,
} from 'client/store/actions/index'

export default () => {
  //
  const { dispatch, getState } = getStore()
  const browseQuestionsForm = getState().form[FormName.BrowseQuestionsForm]

  removeLocalItem(X_AUTH_TOKEN)
  dispatch(storeUser(null))
  dispatch(storeAuthToken(null))
  dispatch(resetQuestionsData())
  dispatch(
    storeFormState(FormName.BrowseQuestionsForm, {
      ...browseQuestionsForm,
      filter: Filter.All,
      userFilter: null,
    })
  )
  dispatch(setCurrentAccountStatus(AccountStatus.UNKNOWN))
  navigateTo(PageKey.AuthPage)
}
