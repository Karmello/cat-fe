import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation, useHistory } from 'react-router-dom'

import { useLocalStorage, getPageByPath, getPageByKey } from 'client/helpers'
import { switchPage, toggleLoading } from 'client/store/actions/index'
import { authenticateUserRequest } from 'client/http/requests/index'
import { AppLoader } from 'client/components/organisms/index'
import { PageKey, TStore } from 'utils/index'
import { dbUserMock } from 'mocks/index'

let initialLoad = true

const RootPage = ({ currentPageKey, userData }) => {
  //
  const [authToken, setAuthToken] = useLocalStorage('authToken')
  const { pathname } = useLocation()
  const { push } = useHistory()
  const dispatch = useDispatch()

  useEffect(() => {
    if (initialLoad) {
      if (!authToken) {
        const page = getPageByKey(PageKey.AuthPage)
        push(page.path)
        dispatch(switchPage(page.key))
      } else {
        if (!userData) {
          authenticateUserRequest(dbUserMock).then(() => {
            dispatch(toggleLoading(false))
            let page = getPageByPath(pathname)
            if (!page || page.key === PageKey.RootPage) {
              page = getPageByKey(PageKey.HomePage)
            } else {
              page = getPageByPath(pathname)
            }
            push(page.path)
            dispatch(switchPage(page.key))
          })
        }
      }
      initialLoad = false
    } else {
      let page = getPageByPath(pathname)
      if (!page) page = getPageByKey(PageKey.HomePage)
      if (page.key !== currentPageKey) {
        push(page.path)
        dispatch(switchPage(page.key))
      }
    }
  })

  if (authToken && !userData) {
    return <AppLoader />
  } else if (currentPageKey !== PageKey.RootPage) {
    const page = getPageByKey(currentPageKey)
    return <page.component />
  } else {
    return null
  }
}

export default connect((store: TStore) => ({
  currentPageKey: store.app.currentPageKey,
  userData: store.remoteData.user,
}))(RootPage)
