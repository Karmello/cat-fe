import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Container } from 'semantic-ui-react'
import isEmpty from 'lodash/isEmpty'

import { IUser, X_AUTH_TOKEN } from 'shared/utils/index'
import { PageKey, TStore, TPage, REQUEST_DELAY } from 'utils/index'
import { getPageByPath, getPageByKey, removeLocalItem, navigateTo } from 'client/helpers/index'
import { switchPage, toggleLoading } from 'client/store/actions/index'
import { authenticateUserRequest } from 'client/http/index'
import { AppBar, AppFooter } from 'client/components/index'

import AccountActivationMsg from './AccountActivationMsg/AccountActivationMsg'

import styles from 'client/styles.module.css'

type TProps = {
  authToken: string
  initialLoad: boolean
  setInitialLoad: (initialLoad: boolean) => void
}

type TStateProps = {
  currentPageKey: PageKey
  user: IUser
}

const RootPage = ({
  authToken,
  initialLoad,
  setInitialLoad,
  currentPageKey,
  user,
}: TProps & TStateProps) => {
  //
  const { pathname } = useLocation()
  const dispatch = useDispatch()

  const _navigateTo = (page: TPage) => {
    if (page.path !== pathname) navigateTo(page.key)
    if (page.key !== currentPageKey) dispatch(switchPage(page.key))
  }

  const shouldNavigateHome = (targetPage: TPage) =>
    targetPage.disableInitialLoadEnter ||
    [PageKey.RootPage, PageKey.AuthPage].includes(targetPage.key)

  useEffect(() => {
    let targetPage = getPageByPath(pathname) || ({} as TPage)
    if (initialLoad) {
      dispatch(toggleLoading(true))
      if (!authToken) {
        setTimeout(() => {
          _navigateTo(targetPage.allowWithoutAuth ? targetPage : getPageByKey(PageKey.AuthPage))
          dispatch(toggleLoading(false))
          setInitialLoad(false)
        }, REQUEST_DELAY)
      } else {
        if (!user && targetPage.key !== PageKey.ErrorPage) {
          authenticateUserRequest()
            .then(() => {
              if (shouldNavigateHome(targetPage)) targetPage = getPageByKey(PageKey.HomePage)
              _navigateTo(targetPage)
              dispatch(toggleLoading(false))
              setInitialLoad(false)
            })
            .catch(() => {
              removeLocalItem(X_AUTH_TOKEN)
              setInitialLoad(false)
            })
        }
      }
    } else {
      dispatch(toggleLoading(false))
      if (isEmpty(targetPage)) targetPage = getPageByKey(PageKey.HomePage)
      if (targetPage.key !== currentPageKey) _navigateTo(targetPage)
    }
  })

  if (currentPageKey === PageKey.RootPage) return null

  const currentPage = getPageByKey(currentPageKey)
  if (!currentPage || (initialLoad && currentPage.disableInitialLoadEnter)) return null

  return (
    <>
      <AppBar />
      <div className={styles.container}>
        <Container fluid>
          <AccountActivationMsg user={user} />
          <currentPage.component />
        </Container>
      </div>
      <AppFooter />
    </>
  )
}

export default connect<any, any, any>((store: TStore) => ({
  currentPageKey: store.app.currentPageKey,
  user: store.remoteData.user,
}))(RootPage)
