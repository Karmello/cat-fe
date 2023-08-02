import { useEffect, useState, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Routes, Route, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { DEFAULT_LANG, DEFAULT_THEME, State } from 'client/utils'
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
  const { t, i18n } = useTranslation()
  const { user } = useSelector((state: State) => state.api)
  const dispatch = useDispatch()
  const { pathname } = useLocation()
  const { getLocalAuthUser, getLastUserConfig } = useLocalStorage()
  const { displaySnackBar } = useSnackBar()
  const { navigateTo } = usePage()
  const { setLoggedIn, isLoggedIn } = useStoreData()
  const { getAccountStatus } = useApiDataMapper()

  const [isLoading, setIsLoading] = useState<boolean>(true)

  const { mutateAsync: authenticate } = useAuthenticateUser({
    authType: 'TOKEN',
    onSuccess: data => {
      const lastUserConfig = getLastUserConfig()
      const html = document.querySelector('html')
      html.setAttribute('data-theme', lastUserConfig?.theme || DEFAULT_THEME)
      i18n.changeLanguage(lastUserConfig?.lang || DEFAULT_LANG)
      setLoggedIn(dispatch, data.user, getAccountStatus(data.user))
      if (['/', '/auth'].includes(pathname) || !paths.includes(pathname)) {
        navigateTo({ path: '/home' })
      }
    },
    onError: err => {
      navigateTo({ path: '/auth' })
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  useEffect(() => {
    const token = getLocalAuthUser()?.token

    if (!token) {
      const lastUserConfig = getLastUserConfig()
      i18n.changeLanguage(lastUserConfig?.lang || DEFAULT_LANG)

      if (
        ['/', '/profile', '/settings'].includes(pathname) ||
        !paths.includes(pathname)
      ) {
        setTimeout(() => {
          setIsLoading(false)
          navigateTo({ path: '/auth' })
        }, 1000)
      } else {
        setTimeout(() => {
          setIsLoading(false)
        }, 1000)
      }
    } else {
      authenticate({
        token,
      }).then(
        () => {
          setIsLoading(false)
        },
        () => {
          setIsLoading(false)
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return useMemo(() => {
    if (isLoading) {
      return <Loader active content={t('rootPage.loader.content')} />
    }

    const isUserLoggedIn = isLoggedIn(user)

    if (pathname === '/auth' && isUserLoggedIn) {
      navigateTo({ path: '/home', replaceInHistory: true })
      return null
    } else if (['/profile', '/settings'].includes(pathname) && !isUserLoggedIn) {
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, isLoading, t])
}

export default RootPage
