import { useEffect } from 'react'
import { Route, useLocation, useHistory } from 'react-router-dom'

import { X_AUTH_TOKEN, AppError } from 'atw-shared/utils'
import { useStoreData, useLocalStorage, useSnackBar } from 'client/hooks'
import { useAuthenticateUser } from 'client/api'
import * as pages from 'client/pages'
import { setLoggedIn, isLoggedIn } from 'client/hooks/useStoreData'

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
    app: { accountStatus },
  } = useStoreData()

  const {
    mutateAsync: authenticate,
    data: user,
    isSuccess,
    isError,
  } = useAuthenticateUser()

  const { pathname } = useLocation()
  const { push } = useHistory()
  const { getItem } = useLocalStorage()
  const { displayError } = useSnackBar()

  const token = getItem(X_AUTH_TOKEN)
  const isUserLoggedIn = isLoggedIn()

  useEffect(() => {
    if (token) {
      authenticate().then(
        data => {
          setLoggedIn(data)
          if (['/', '/auth'].includes(pathname) || !paths.includes(pathname)) {
            push('/home')
          }
        },
        err => {
          push('/auth')
          if (err && err.code === AppError.AuthenticationFailed) {
            displayError(err.message)
          }
        }
      )
    } else if (
      ['/', '/profile', '/settings'].includes(pathname) ||
      !paths.includes(pathname)
    ) {
      push('/auth')
    }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  if (token && !isUserLoggedIn && !isSuccess && !isError) {
    return <Loader isLoading />
  }

  return (
    <>
      <TopBar />
      <PageContainer>
        <AccountActivationMsg user={user} accountStatus={accountStatus} />
        {!isUserLoggedIn && (
          <>
            <Route exact path="/auth" component={pages.AuthPage} />
          </>
        )}
        {isUserLoggedIn && (
          <>
            <Route exact path="/profile" component={pages.ProfilePage} />
            <Route exact path="/settings" component={pages.SettingsPage} />
          </>
        )}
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
