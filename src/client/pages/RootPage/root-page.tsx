import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { X_AUTH_TOKEN } from 'atw-shared/utils'
import { PageKey, AppSnackBarType } from 'client/utils'
import { switchPage, toggleLoading, toggleSnackBar } from 'client/store/actions'
import { authenticateUserRequest } from 'client/http'
import { useStoreData } from 'client/hooks'

import {
  getPageByPath,
  getPageByKey,
  getLocalItem,
  removeLocalItem,
  navigateTo,
} from 'client/helpers'

import TopBar from './top-bar'
import Footer from './footer'
import AccountActivationMsg from './account-activation-msg'
import PageContainer from './page-container'

const RootPage = () => {
  console.error('!')
  const { t } = useTranslation()

  const {
    app: { currentAccountStatus, currenPageKey },
    api: { user },
  } = useStoreData()

  const dispatch = useDispatch()
  const { pathname } = useLocation()

  const updateCurrenPageKey = (targetPageKey: PageKey) => {
    if (targetPageKey !== currenPageKey) {
      dispatch(switchPage(targetPageKey))
    }
  }

  // redirecting unknown user to authorization page on initial app enter
  useEffect(() => {
    const authToken = getLocalItem(X_AUTH_TOKEN)
    if (!authToken) {
      const targetPage = getPageByPath(pathname)
      if (targetPage?.disableRedirectToAuth) {
        updateCurrenPageKey(targetPage.key)
      } else {
        navigateTo(PageKey.AuthPage, undefined, true)
        updateCurrenPageKey(PageKey.AuthPage)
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
            updateCurrenPageKey(PageKey.HomePage)
          } else {
            updateCurrenPageKey(targetPage.key)
          }
          dispatch(toggleLoading(false))
        })
        .catch(() => {
          removeLocalItem(X_AUTH_TOKEN)
          if (targetPage.key !== PageKey.AuthPage) {
            navigateTo(PageKey.AuthPage)
          }
          updateCurrenPageKey(PageKey.AuthPage)
          dispatch(toggleSnackBar(AppSnackBarType.Info, t('rootPage.sessionExpired')))
        })
    }
  }, [])

  // handling unknown user page change
  useEffect(() => {
    const authToken = getLocalItem(X_AUTH_TOKEN)
    // making sure it's unknown user and it's not an initial app enter
    if (!authToken && currenPageKey !== PageKey.RootPage) {
      const targetPage = getPageByPath(pathname)
      // when navigating to any other page then root
      if (![PageKey.RootPage].includes(targetPage.key)) {
        // when target page requires authentication
        if (targetPage.authRequired) {
          navigateTo(PageKey.AuthPage, undefined, true)
          updateCurrenPageKey(PageKey.AuthPage)
        } else {
          updateCurrenPageKey(targetPage.key)
        }
      }
    }
  }, [pathname])

  // handling authenticated user page change
  useEffect(() => {
    const authToken = getLocalItem(X_AUTH_TOKEN)
    // making sure it's authenticated user and it's not an initial app enter
    if (authToken && currenPageKey !== PageKey.RootPage) {
      const targetPage = getPageByPath(pathname)
      // when trying to navigate to authorization page
      if (targetPage.key === PageKey.AuthPage) {
        navigateTo(PageKey.HomePage, undefined, true)
        updateCurrenPageKey(PageKey.HomePage)
      } else {
        // navigating to any other page then auth page
        updateCurrenPageKey(targetPage.key)
      }
    }
  }, [pathname])

  return useMemo(() => {
    // Showing white empty page when root page as current page
    if (currenPageKey === PageKey.RootPage) return null

    const currenPage = getPageByKey(currenPageKey)

    return (
      <>
        <TopBar />
        <PageContainer>
          {currenPageKey !== PageKey.ErrorPage && (
            <AccountActivationMsg
              user={user}
              currentAccountStatus={currentAccountStatus}
            />
          )}
          <currenPage.component />
        </PageContainer>
        <Footer />
      </>
    )
  }, [currenPageKey])
}

export default RootPage
