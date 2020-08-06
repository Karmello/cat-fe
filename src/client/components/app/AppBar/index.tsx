import React from 'react'
import { useHistory } from 'react-router-dom'
import { connect, useDispatch } from 'react-redux'

import { getPageByKey, removeAuthToken } from 'client/helpers'
import { storeUser } from 'client/store/actions'
import pageConfig from 'client/components/pages'
import { TStore, PageKey } from 'utils/index'

import View from './View'

const AppBar = ({ userData }) => {
  //
  const dispatch = useDispatch()
  const { push } = useHistory()

  const navigateTo = (pageKey: PageKey, userId: string) => {
    let path = pageConfig[pageKey].path
    if (pageKey === PageKey.ProfilePage) path += `?_id=${userData._id}`
    push(path)
  }

  const handleLogout = () => {
    removeAuthToken()
    dispatch(storeUser(null))
    push(getPageByKey(PageKey.HomePage).path)
  }

  return <View navigateTo={navigateTo} handleLogout={handleLogout} loggedIn={Boolean(userData)} />
}

export default connect((store: TStore) => ({
  userData: store.remoteData.user,
}))(AppBar)
