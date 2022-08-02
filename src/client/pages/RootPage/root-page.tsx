import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Container } from 'semantic-ui-react'

import { X_AUTH_TOKEN } from 'atw-shared/utils'
import { PageKey, AppSnackBarType } from 'client/utils'
import { switchPage, toggleLoading, toggleSnackBar } from 'client/store/actions'
import { authenticateUserRequest } from 'client/http'
import { useStoreData } from 'client/hooks'
import dict from 'client/dictionary'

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
  const {
    app: { currentAccountStatus, currenPageKey },
    api: { user },
  } = useStoreData()

  const dispatch = useDispatch()
  const { pathname } = useLocation()

  const updateCurrenPageKey = (targePageKey: PageKey) => {
    if (targePageKey !== currenPageKey) {
      dispatch(switchPage(targePageKey))
    }
  }

  // redirecting unknown user to authorization page on initial app enter
  useEffect(() => {
    const authToken = getLocalItem(X_AUTH_TOKEN)
    if (!authToken) {
      const targePage = getPageByPath(pathname)
      if (targePage.disableRedirectToAuth) {
        updateCurrenPageKey(targePage.key)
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
      const targePage = getPageByPath(pathname)
      authenticateUserRequest()
        .then(() => {
          if (!targePage || targePage.disableOnInitEnter) {
            navigateTo(PageKey.HomePage)
            updateCurrenPageKey(PageKey.HomePage)
          } else {
            updateCurrenPageKey(targePage.key)
          }
          dispatch(toggleLoading(false))
        })
        .catch(() => {
          removeLocalItem(X_AUTH_TOKEN)
          if (targePage.key !== PageKey.AuthPage) {
            navigateTo(PageKey.AuthPage)
          }
          updateCurrenPageKey(PageKey.AuthPage)
          dispatch(toggleSnackBar(AppSnackBarType.Info, dict.rootPage.sessionExpired))
        })
    }
  }, [])

  // handling unknown user page change
  useEffect(() => {
    const authToken = getLocalItem(X_AUTH_TOKEN)
    // making sure it's unknown user and it's not an initial app enter
    if (!authToken && currenPageKey !== PageKey.RootPage) {
      const targePage = getPageByPath(pathname)
      // when navigating to any other page then root
      if (![PageKey.RootPage].includes(targePage.key)) {
        // when target page requires authentication
        if (targePage.authRequired) {
          navigateTo(PageKey.AuthPage, undefined, true)
          updateCurrenPageKey(PageKey.AuthPage)
        } else {
          updateCurrenPageKey(targePage.key)
        }
      }
    }
  }, [pathname])

  // handling authenticated user page change
  useEffect(() => {
    const authToken = getLocalItem(X_AUTH_TOKEN)
    // making sure it's authenticated user and it's not an initial app enter
    if (authToken && currenPageKey !== PageKey.RootPage) {
      const targePage = getPageByPath(pathname)
      // when trying to navigate to authorization page
      if (targePage.key === PageKey.AuthPage) {
        navigateTo(PageKey.HomePage, undefined, true)
        updateCurrenPageKey(PageKey.HomePage)
      } else {
        // navigating to any other page then auth page
        updateCurrenPageKey(targePage.key)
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
        <Container fluid>
          <PageContainer>
            {currenPageKey !== PageKey.ErrorPage && (
              <AccountActivationMsg
                user={user}
                currentAccountStatus={currentAccountStatus}
              />
            )}
            <currenPage.component />
          </PageContainer>
        </Container>
        <Footer />
      </>
    )
  }, [currenPageKey])
}

export default RootPage
