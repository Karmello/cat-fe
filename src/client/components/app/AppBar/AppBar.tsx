import React from 'react'
import { connect, useDispatch } from 'react-redux'

import { X_AUTH_TOKEN, Filter } from 'shared/utils/index'
import { TStore, PageKey, FormName } from 'utils/index'
import { removeLocalItem, navigateTo } from 'client/helpers/index'
import dict from 'dictionary/index'

import {
  storeUser,
  storeAuthToken,
  resetQuestionsData,
  storeFormState,
} from 'client/store/actions/index'

import AppBarView from './AppBarView'

const AppBar = ({ currentPageKey, error, user, browseQuestionsForm }) => {
  //
  const dispatch = useDispatch()

  const _navigateTo = (pageKey: PageKey) => {
    navigateTo(pageKey, pageKey === PageKey.ProfilePage ? { _id: user._id } : null)
  }

  const handleLogout = () => {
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
    navigateTo(PageKey.AuthPage)
  }

  if (currentPageKey === PageKey.RootPage) return null

  return (
    <AppBarView
      navigateTo={_navigateTo}
      handleLogout={handleLogout}
      user={user}
      disabled={currentPageKey === PageKey.ErrorPage && dict.errorPage.errors[error].reload}
    />
  )
}

export default connect((store: TStore) => ({
  currentPageKey: store.app.currentPageKey,
  error: store.app.error,
  user: store.remoteData.user,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(AppBar)
