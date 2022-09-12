import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Route, useLocation } from 'react-router-dom'

import { X_AUTH_TOKEN } from 'atw-shared/utils'
import { State } from 'client/utils'
import { useAuthenticateUser } from 'client/api'
import * as pages from 'client/pages'

import {
  useLocalStorage,
  useSnackBar,
  usePage,
  useStoreData,
  useApiDataMapper,
} from 'client/hooks'

import Loader from './loader'
import TopBar from './top-bar'
import Footer from './footer'
import AccountActivationMsg from './account-activation-msg'
import PageContainer from './page-container'

const paths = [
  '/',
  '/auth',
  '/home',
  '/browse',
  '/random',
  '/create',
  '/question',
  '/profile',
  '/settings',
  '/about',
]

const RootPage = () => {
  const { user } = useSelector((state: State) => state.api)
  const dispatch = useDispatch()
  const { pathname } = useLocation()
  const { getItem } = useLocalStorage()
  const { displaySnackBar } = useSnackBar()
  const { navigateTo } = usePage()
  const { setLoggedIn, isLoggedIn } = useStoreData()
  const { getAccountStatus } = useApiDataMapper()

  const {
    mutateAsync: authenticate,
    isSuccess,
    isError,
  } = useAuthenticateUser({
    authType: 'TOKEN',
    onSuccess: data => {
      if (['/', '/auth'].includes(pathname) || !paths.includes(pathname)) {
        navigateTo({ path: '/profile?_id=' + data.user._id })
      }
      setLoggedIn(dispatch, data.user, getAccountStatus(data.user))
    },
    onError: err => {
      navigateTo({ path: '/auth' })
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const token = getItem(X_AUTH_TOKEN)
  const isUserLoggedIn = isLoggedIn(user)

  useEffect(() => {
    if (token) {
      authenticate({
        token,
      })
    } else if (
      ['/', '/profile', '/settings'].includes(pathname) ||
      !paths.includes(pathname)
    ) {
      navigateTo({ path: '/auth' })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  if (token && !isUserLoggedIn && !isSuccess && !isError) {
    return <Loader isLoading />
  }

  if (isUserLoggedIn && ['/auth'].includes(pathname)) {
    navigateTo({ path: '/home', replaceInHistory: true })
    return null
  } else if (!isUserLoggedIn && ['/profile', '/settings'].includes(pathname)) {
    navigateTo({ path: '/auth', replaceInHistory: true })
    return null
  }

  return (
    <>
      <TopBar />
      <PageContainer>
        <AccountActivationMsg />
        <Route exact path="/auth" component={pages.AuthPage} />
        <Route exact path="/profile" component={pages.ProfilePage} />
        <Route exact path="/settings" component={pages.SettingsPage} />
        <Route exact path="/question" component={pages.QuestionPage} />
        <Route exact path="/home" component={pages.HomePage} />
        <Route exact path="/browse" component={pages.BrowseQuestionsPage} />
        <Route exact path="/random" component={pages.RandomQuestionPage} />
        <Route exact path="/create" component={pages.CreateQuestionPage} />
        <Route exact path="/about" component={pages.AboutPage} />
      </PageContainer>
      <Footer />
    </>
  )
}

export default RootPage
