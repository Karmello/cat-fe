import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Routes, Route, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Filter } from 'atw-shared/utils'
import { DEFAULT_LANG, DEFAULT_THEME, State } from 'client/utils'
import { useAuthenticateUser } from 'client/api'
import { Loader } from 'client/components'
import { useAppContext, usePage } from 'client/hooks'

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
  displaySnackBar,
  getAccountStatus,
  setLoggedIn,
  isLoggedIn,
  getLocalAuthUser,
  getLocalLastUserConfig,
  startUserSocket,
  stopQuestionSocket,
  killRecoverEmailSocket,
} from 'client/services'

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
  const dispatch = useDispatch()
  const { pathname } = useLocation()
  const {
    isAppLoading,
    setIsAppLoading,
    recoverPassToken,
    setBrowseQuestionsPageState,
    setAuthUser,
    authUser,
  } = useAppContext()
  const { navigateTo } = usePage()

  const { questionId } = useSelector((state: State) => state.modal.QUESTION_MODAL)

  const { mutateAsync: authenticate } = useAuthenticateUser({
    authType: 'TOKEN',
    onSuccess: data => {
      const lastUserConfig = getLocalLastUserConfig()
      const html = document.querySelector('html')
      html.setAttribute('data-theme', lastUserConfig?.theme || DEFAULT_THEME)
      i18n.changeLanguage(lastUserConfig?.lang || DEFAULT_LANG)

      if (data.user.config.confirmed) {
        setBrowseQuestionsPageState(state => ({ ...state, tabKey: Filter.NotAnswered }))
      }

      setAuthUser(data.user)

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
    const token = getLocalAuthUser().token

    if (!token) {
      const lastUserConfig = getLocalLastUserConfig()
      i18n.changeLanguage(lastUserConfig?.lang || DEFAULT_LANG)

      if (
        ['/', '/profile', '/settings'].includes(pathname) ||
        !paths.includes(pathname)
      ) {
        setTimeout(() => {
          setIsAppLoading(false)
          navigateTo({ path: '/auth' })
        }, 1000)
      } else {
        setTimeout(() => {
          setIsAppLoading(false)
        }, 1000)
      }
    } else {
      authenticate({
        token,
      }).then(
        data => {
          startUserSocket(data.user._id.toString())
          setIsAppLoading(false)
        },
        () => {
          setIsAppLoading(false)
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!recoverPassToken) {
      killRecoverEmailSocket()
    }
  }, [recoverPassToken])

  useEffect(() => {
    if (!['/home', '/browse', '/question'].includes(pathname) || !questionId) {
      stopQuestionSocket()
    }
  }, [pathname, questionId])

  return useMemo(() => {
    if (isAppLoading) {
      return <Loader active />
    }

    const isUserLoggedIn = isLoggedIn(authUser)

    if (['/', '/auth'].includes(pathname) && isUserLoggedIn) {
      navigateTo({ path: '/home', replaceInHistory: true })
      return null
    } else if (['/', '/profile', '/settings'].includes(pathname) && !isUserLoggedIn) {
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
  }, [pathname, isAppLoading, t])
}

export default RootPage
