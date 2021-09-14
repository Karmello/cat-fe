import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Container } from 'semantic-ui-react'
import qs from 'qs'

import { IUser, X_AUTH_TOKEN } from 'shared/utils/index'
import { PageKey, TStore, AccountStatus, AppSnackBarType } from 'utils/index'
import { switchPage, toggleLoading, toggleSnackBar } from 'client/store/actions/index'
import { authenticateUserRequest } from 'client/http/index'
import { AppBar, AppFooter, PageContainer } from 'client/components/index'
import dict from 'src/dictionary/index'

import {
  getPageByPath,
  getPageByKey,
  getLocalItem,
  removeLocalItem,
  navigateTo,
} from 'client/helpers/index'

import AccountActivationMsg from './AccountActivationMsg/AccountActivationMsg'

type TProps = {
  currentAccountStatus: AccountStatus
  currentPageKey: PageKey
  user: IUser
}

const RootPage = ({ currentAccountStatus, currentPageKey, user }: TProps) => {
  //
  const dispatch = useDispatch()
  const { pathname, search } = useLocation()

  const updateCurrentPageKey = (targetPageKey: PageKey) => {
    if (targetPageKey !== currentPageKey) {
      dispatch(switchPage(targetPageKey))
    }
  }

  // checking for logout query param
  useEffect(() => {
    if (qs.parse(search.substring(1)).hasOwnProperty('logout')) {
      removeLocalItem(X_AUTH_TOKEN)
      window.location.assign('/')
    }
  }, [])

  // redirecting unknown user to authorization page on initial app enter
  useEffect(() => {
    const authToken = getLocalItem(X_AUTH_TOKEN)
    if (!authToken) {
      const targetPage = getPageByPath(pathname)
      if (targetPage.disableRedirectToAuth) {
        updateCurrentPageKey(targetPage.key)
      } else {
        navigateTo(PageKey.AuthPage, undefined, true)
        updateCurrentPageKey(PageKey.AuthPage)
      }
    }
  }, [])

  // authenticating user on initial app enter when token available
  useEffect(() => {
    const authToken = getLocalItem(X_AUTH_TOKEN)
    if (authToken) {
      dispatch(toggleLoading(true))
      const targetPage = getPageByPath(pathname)
      authenticateUserRequest()
        .then(() => {
          if (!targetPage || targetPage.disableOnInitEnter) {
            navigateTo(PageKey.HomePage)
            updateCurrentPageKey(PageKey.HomePage)
          } else {
            updateCurrentPageKey(targetPage.key)
          }
          dispatch(toggleLoading(false))
        })
        .catch(() => {
          removeLocalItem(X_AUTH_TOKEN)
          if (targetPage.key !== PageKey.AuthPage) {
            navigateTo(PageKey.AuthPage)
          }
          updateCurrentPageKey(PageKey.AuthPage)
          dispatch(toggleSnackBar(AppSnackBarType.Info, dict.rootPage.sessionExpired))
        })
    }
  }, [])

  // handling unknown user page change
  useEffect(() => {
    const authToken = getLocalItem(X_AUTH_TOKEN)
    // making sure it's unknown user and it's not an initial app enter
    if (!authToken && currentPageKey !== PageKey.RootPage) {
      const targetPage = getPageByPath(pathname)
      // when navigating to any other page then root
      if (![PageKey.RootPage].includes(targetPage.key)) {
        // when target page requires authentication
        if (targetPage.authRequired) {
          navigateTo(PageKey.AuthPage, undefined, true)
          updateCurrentPageKey(PageKey.AuthPage)
        } else {
          updateCurrentPageKey(targetPage.key)
        }
      }
    }
  }, [pathname])

  // handling authenticated user page change
  useEffect(() => {
    const authToken = getLocalItem(X_AUTH_TOKEN)
    // making sure it's authenticated user and it's not an initial app enter
    if (authToken && currentPageKey !== PageKey.RootPage) {
      const targetPage = getPageByPath(pathname)
      // when trying to navigate to authorization page
      if (targetPage.key === PageKey.AuthPage) {
        navigateTo(PageKey.HomePage, undefined, true)
        updateCurrentPageKey(PageKey.HomePage)
      } else {
        // navigating to any other page then auth page
        updateCurrentPageKey(targetPage.key)
      }
    }
  }, [pathname])

  // Showing white empty page when root page as current page
  if (currentPageKey === PageKey.RootPage) return null

  const currentPage = getPageByKey(currentPageKey)

  return (
    <>
      <AppBar />
      <Container fluid>
        <PageContainer>
          {currentPageKey !== PageKey.ErrorPage && (
            <AccountActivationMsg user={user} currentAccountStatus={currentAccountStatus} />
          )}
          <currentPage.component />
        </PageContainer>
      </Container>
      <AppFooter />
    </>
  )
}

export default connect<any, any, any>((store: TStore) => ({
  currentAccountStatus: store.app.currentAccountStatus,
  currentPageKey: store.app.currentPageKey,
  user: store.remoteData.user,
}))(RootPage)
