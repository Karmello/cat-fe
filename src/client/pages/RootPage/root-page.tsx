import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { X_AUTH_TOKEN, AccountStatus, Filter } from 'atw-shared/utils'
import { PageKey, AppSnackBarType, FormName } from 'client/utils'

import {
  useStoreData,
  useLocalStorage,
  usePage,
  useAuthenticateUser,
  useApiDataMapper,
} from 'client/hooks'

import {
  switchPage,
  toggleSnackBar,
  storeUser,
  storeAuthToken,
  resetFormState,
  resetQuestionsData,
  switchSettingsPageTab,
  setCurrentAccountStatus,
  storeFormState,
} from 'client/store/actions'

import Loader from './loader'
import TopBar from './top-bar'
import Footer from './footer'
import AccountActivationMsg from './account-activation-msg'
import PageContainer from './page-container'

const RootPage = () => {
  const { getPageByKey, getPageByPath, navigateTo } = usePage()
  const { getItem, removeItem } = useLocalStorage()
  const { t } = useTranslation()
  const { getAccountStatus } = useApiDataMapper()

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

  const { mutateAsync: authenticate, isLoading: isAuthenticating } = useAuthenticateUser()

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
      authenticate().then(
        data => {
          dispatch(storeUser(data))
          dispatch(setCurrentAccountStatus(getAccountStatus(data)))
          dispatch(
            storeFormState(FormName.BrowseQuestionsForm, {
              filter: Filter.NotAnswered,
            })
          )
          const targetPage = getPageByPath(pathname)
          if (!targetPage || targetPage.disableOnInitEnter) {
            navigateTo(PageKey.HomePage)
            updateCurrentPageKey(PageKey.HomePage)
          } else {
            updateCurrentPageKey(targetPage.key)
          }
        },
        () => {
          removeItem(X_AUTH_TOKEN)
          dispatch(storeUser(null))
          dispatch(storeAuthToken(null))
          dispatch(resetQuestionsData())
          dispatch(resetFormState(FormName.BrowseQuestionsForm))
          dispatch(resetFormState(FormName.AuthenticationForm))
          dispatch(switchSettingsPageTab(1))
          dispatch(setCurrentAccountStatus(AccountStatus.UNKNOWN))

          const targetPage = getPageByPath(pathname)
          if (targetPage.key !== PageKey.AuthPage) {
            navigateTo(PageKey.AuthPage)
          }
          updateCurrentPageKey(PageKey.AuthPage)
          dispatch(toggleSnackBar(AppSnackBarType.Info, t('rootPage.sessionExpired')))
        }
      )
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
    if (currentPageKey === PageKey.RootPage) {
      return <Loader isLoading={isAuthenticating} />
    }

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
  }, [currentPageKey, isAuthenticating])
}

export default RootPage
