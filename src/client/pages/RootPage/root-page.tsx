import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Routes, Route, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { X_AUTH_TOKEN } from 'atw-shared/utils'
import { State } from 'client/utils'
import { useAuthenticateUser } from 'client/api'

import {
  AuthPage,
  ProfilePage,
  SettingsPage,
  QuestionPage,
  HomePage,
  BrowseQuestionsPage,
  RandomQuestionPage,
  CreateQuestionPage,
  AboutPage,
} from 'client/pages'

import {
  useLocalStorage,
  useSnackBar,
  usePage,
  useStoreData,
  useApiDataMapper,
} from 'client/hooks'

import { Loader } from 'client/components'

import TopBar from './TopBar/top-bar'
import Footer from './Footer/footer'
import AccountActivationMsg from './AccountActivationMsg/account-activation-msg'
import PageContainer from './PageContainer/page-container'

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
  const { t } = useTranslation()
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
      }).catch(() => null)
    } else if (
      ['/', '/profile', '/settings'].includes(pathname) ||
      !paths.includes(pathname)
    ) {
      navigateTo({ path: '/auth' })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (token && !isUserLoggedIn && !isSuccess && !isError) {
    return <Loader isLoading text={t('rootPage.loader.content')} />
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
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/question" element={<QuestionPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/browse" element={<BrowseQuestionsPage />} />
          <Route path="/random" element={<RandomQuestionPage />} />
          <Route path="/create" element={<CreateQuestionPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/" element={null} />
        </Routes>
      </PageContainer>
      <Footer />
    </>
  )
}

export default RootPage
