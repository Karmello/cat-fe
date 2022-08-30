import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Route, useLocation, useHistory } from 'react-router-dom'

import { X_AUTH_TOKEN, Filter } from 'atw-shared/utils'
import { AppSnackBarType, FormName } from 'client/utils'
import { useStoreData, useLocalStorage, useApiDataMapper } from 'client/hooks'
import { useAuthenticateUser } from 'client/api'
import * as pages from 'client/pages'

import {
  setUser,
  setAccountStatus,
  setFormState,
  toggleSnackBar,
} from 'client/store/actions'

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
  const {
    app: { currentAccountStatus },
  } = useStoreData()

  const {
    mutateAsync: authenticate,
    isLoading: isAuthenticating,
    isSuccess: isAuthenticated,
    data: user,
  } = useAuthenticateUser()

  const { pathname } = useLocation()
  const { push } = useHistory()
  const { getItem } = useLocalStorage()
  const dispatch = useDispatch()
  const { getAccountStatus } = useApiDataMapper()

  const token = getItem(X_AUTH_TOKEN)

  useEffect(() => {
    // navigating to root when unknown path
    if (!paths.includes(pathname)) {
      return push('/')
    }
    // navigating to /auth when entering sensitive route without token
    if (!token && ['/', '/profile', '/settings'].includes(pathname)) {
      return push('/auth')
    }
    // making auth request when token present
    if (token && !isAuthenticated) {
      authenticate().then(
        () => {
          if (['/', '/auth'].includes(pathname)) {
            push('/home')
          }
        },
        err => {
          push('/auth')
          dispatch(toggleSnackBar(AppSnackBarType.Error, err))
        }
      )
    }
  }, [pathname])

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(setUser(user))
      dispatch(setAccountStatus(getAccountStatus(user)))
      dispatch(
        setFormState(FormName.BrowseQuestionsForm, {
          filter: Filter.NotAnswered,
        })
      )
    }
  }, [isAuthenticated])

  return useMemo(() => {
    if (isAuthenticating) {
      return <Loader isLoading />
    }

    if (pathname === '/') {
      return null
    }

    return (
      <>
        <TopBar />
        <PageContainer>
          <AccountActivationMsg user={user} currentAccountStatus={currentAccountStatus} />
          <Route exact path="/auth" component={pages.AuthPage} />
          <Route exact path="/home" component={pages.HomePage} />
          <Route exact path="/browse" component={pages.BrowseQuestionsPage} />
          <Route exact path="/random" component={pages.RandomQuestionPage} />
          <Route exact path="/create" component={pages.CreateQuestionPage} />
          <Route exact path="/question" component={pages.QuestionPage} />
          <Route exact path="/profile" component={pages.ProfilePage} />
          <Route exact path="/settings" component={pages.SettingsPage} />
          <Route exact path="/about" component={pages.AboutPage} />
        </PageContainer>
        <Footer />
      </>
    )
  }, [pathname, isAuthenticating, isAuthenticated])
}

export default RootPage
