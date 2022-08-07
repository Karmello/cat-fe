import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { X_AUTH_TOKEN } from 'atw-shared/utils'
import { PageKey, AppSnackBarType } from 'client/utils'
import { switchPage, toggleLoading, toggleSnackBar } from 'client/store/actions'
import { authenticateUserRequest } from 'client/http'
import { useStoreData, useLocalStorage, usePage } from 'client/hooks'

import TopBar from './top-bar'
import Footer from './footer'
import AccountActivationMsg from './account-activation-msg'
import PageContainer from './page-container'

const RootPage = () => {
  const { getPageByKey, getPageByPath, navigateTo } = usePage()
  const { getItem, removeItem } = useLocalStorage()
  const { t } = useTranslation()

  const {
    app: { currentAccountStatus, currentPageKey },
    api: { user },
  } = useStoreData()

  const dispatch = useDispatch()
  const { pathname } = useLocation()

  const updateCurrentPageKey = (targetPageKey: PageKey) => {
    if (targetPageKey !== currentPageKey) {
      dispatch(switchPage(targetPageKey))
    }
  }

  // redirecting unknown user to authorization page on initial app enter
  useEffect(() => {
    const authToken = getItem(X_AUTH_TOKEN)
    if (!authToken) {
      const targetPage = getPageByPath(pathname)
      if (targetPage?.disableRedirectToAuth) {
        updateCurrentPageKey(targetPage.key)
      } else {
        navigateTo(PageKey.AuthPage, undefined, true)
        updateCurrentPageKey(PageKey.AuthPage)
      }
    }
  }, [])

  // authenticating user on initial app enter when token available
  useEffect(() => {
    const authToken = getItem(X_AUTH_TOKEN)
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
          removeItem(X_AUTH_TOKEN)
          if (targetPage.key !== PageKey.AuthPage) {
            navigateTo(PageKey.AuthPage)
          }
          updateCurrentPageKey(PageKey.AuthPage)
          dispatch(toggleSnackBar(AppSnackBarType.Info, t('rootPage.sessionExpired')))
        })
    }
  }, [])

  // handling unknown user page change
  useEffect(() => {
    const authToken = getItem(X_AUTH_TOKEN)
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
    const authToken = getItem(X_AUTH_TOKEN)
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

  return useMemo(() => {
    // Showing white empty page when root page as current page
    if (currentPageKey === PageKey.RootPage) return null

    const currentPage = getPageByKey(currentPageKey)

    return (
      <>
        <TopBar />
        <PageContainer>
          {currentPageKey !== PageKey.ErrorPage && (
            <AccountActivationMsg
              user={user}
              currentAccountStatus={currentAccountStatus}
            />
          )}
          <currentPage.component />
        </PageContainer>
        <Footer />
      </>
    )
  }, [currentPageKey])
}

export default RootPage
