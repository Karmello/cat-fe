import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation, useHistory } from 'react-router-dom'

import { IUser } from 'shared/utils/index'
import { getPageByPath, getPageByKey, getAuthToken, removeAuthToken } from 'client/helpers/index'
import { switchPage, toggleLoading } from 'client/store/actions/index'
import { authenticateUserRequest } from 'client/http/requests/index'
import { AppLoader } from 'client/components/organisms/index'
import { PageKey, TStore, TPage, REQUEST_DELAY } from 'utils/index'
import { dbUserMock } from 'mocks/index'

let initialLoad = true

type TProps = {
  authToken?: string
}

type TStateProps = {
  currentPageKey: PageKey
  userData: IUser
}

const RootPage = ({ currentPageKey, userData }: TProps & TStateProps) => {
  //
  const { pathname } = useLocation()
  const { push } = useHistory()
  const dispatch = useDispatch()

  const navigateTo = (page: TPage) => {
    if (page.path !== pathname) push(page.path)
    if (page.key !== currentPageKey) dispatch(switchPage(page.key))
  }

  const authToken = getAuthToken()

  useEffect(() => {
    if (initialLoad) {
      if (!authToken) {
        dispatch(toggleLoading(true))
        setTimeout(() => {
          navigateTo(getPageByKey(PageKey.AuthPage))
          dispatch(toggleLoading(false))
        }, REQUEST_DELAY)
      } else {
        if (!userData) {
          authenticateUserRequest(dbUserMock)
            .then(() => {
              dispatch(toggleLoading(false))
              let page = getPageByPath(pathname)
              if (
                !page ||
                page.disableInitialLoadEnter ||
                [PageKey.RootPage, PageKey.AuthPage].includes(page.key)
              ) {
                page = getPageByKey(PageKey.HomePage)
              } else {
                page = getPageByPath(pathname)
              }
              navigateTo(page)
            })
            .catch(() => {
              removeAuthToken()
              window.location.assign(getPageByKey(PageKey.RootPage).path)
            })
        }
      }
    } else {
      let page = getPageByPath(pathname)
      if (!page) page = getPageByKey(PageKey.HomePage)
      if (page.key !== currentPageKey) navigateTo(page)
    }
  })

  if (!userData && authToken) {
    return <AppLoader />
  } else if (currentPageKey === PageKey.RootPage) {
    return null
  } else {
    const page = getPageByKey(currentPageKey)
    const CurrentPage = page.component
    if (initialLoad && page.disableInitialLoadEnter) {
      return null
    } else {
      initialLoad = false
      return (
        <div style={{ marginTop: '25px' }}>
          <CurrentPage />
        </div>
      )
    }
  }
}

export default connect<any, any, any>((store: TStore) => ({
  currentPageKey: store.app.currentPageKey,
  userData: store.remoteData.user,
}))(RootPage)
