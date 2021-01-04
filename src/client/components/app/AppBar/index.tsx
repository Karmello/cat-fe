import React from 'react'
import { useHistory } from 'react-router-dom'
import { connect, useDispatch } from 'react-redux'

import { X_AUTH_TOKEN } from 'shared/utils/index'
import { TStore, PageKey } from 'utils/index'
import { getPageByKey, removeLocalItem } from 'client/helpers'
import { storeUser, storeAuthToken, resetQuestionsData } from 'client/store/actions'
import pageConfig from 'client/components/pages'

import View from './View'

const AppBar = ({ currentPageKey, user }) => {
  //
  const dispatch = useDispatch()
  const { push } = useHistory()

  const navigateTo = (pageKey: PageKey) => {
    let path = pageConfig[String(pageKey)].path
    if (pageKey === PageKey.ProfilePage) path += `?_id=${user._id}`
    push(path)
  }

  const handleLogout = () => {
    removeLocalItem(X_AUTH_TOKEN)
    dispatch(storeUser(null))
    dispatch(storeAuthToken(null))
    dispatch(resetQuestionsData())
    push(getPageByKey(PageKey.HomePage).path)
  }

  if (currentPageKey === PageKey.ErrorPage) return null
  return <View navigateTo={navigateTo} handleLogout={handleLogout} user={user} />
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    currentPageKey: store.app.currentPageKey,
    user: store.remoteData.user,
  })
)(AppBar)
