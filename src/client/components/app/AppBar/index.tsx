import React from 'react'
import { useHistory } from 'react-router-dom'
import { connect, useDispatch } from 'react-redux'

import { X_AUTH_TOKEN } from 'shared/utils/index'
import { getPageByKey, removeLocalItem } from 'client/helpers'
import { storeUser } from 'client/store/actions'
import pageConfig from 'client/components/pages'
import { TStore, PageKey } from 'utils/index'

import View from './View'

const AppBar = ({ user }) => {
  //
  const dispatch = useDispatch()
  const { push } = useHistory()

  const navigateTo = (pageKey: PageKey, userId: string) => {
    let path = pageConfig[pageKey].path
    if (pageKey === PageKey.ProfilePage) path += `?_id=${user._id}`
    push(path)
  }

  const handleLogout = () => {
    removeLocalItem(X_AUTH_TOKEN)
    dispatch(storeUser(null))
    push(getPageByKey(PageKey.HomePage).path)
  }

  return <View navigateTo={navigateTo} handleLogout={handleLogout} user={user} />
}

export default connect((store: TStore) => ({
  user: store.remoteData.user,
}))(AppBar)
