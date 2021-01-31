import React from 'react'
import { connect, useDispatch } from 'react-redux'

import { X_AUTH_TOKEN } from 'shared/utils/index'
import { TStore, PageKey } from 'utils/index'
import { removeLocalItem, navigateTo } from 'client/helpers/index'
import { storeUser, storeAuthToken, resetQuestionsData } from 'client/store/actions/index'
import dict from 'dictionary/index'

import View from './View'

const AppBar = ({ currentPageKey, error, user }) => {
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
    navigateTo(PageKey.HomePage)
  }

  if (currentPageKey === PageKey.RootPage) return null

  return (
    <View
      navigateTo={_navigateTo}
      handleLogout={handleLogout}
      user={user}
      disabled={currentPageKey === PageKey.ErrorPage && dict.errorPage.errors[error].reload}
    />
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    currentPageKey: store.app.currentPageKey,
    error: store.app.error,
    user: store.remoteData.user,
  })
)(AppBar)
