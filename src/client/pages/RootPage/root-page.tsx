import { useEffect, useMemo } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import qs from 'qs'

import { Loader, useSnackBar } from '@karmello/ui-bb'
import { useAuthenticateUser } from '@karmello/wa-bb'
import { ApiUrlPath, Filter, IUser, X_AUTH_TOKEN } from 'cat-shared/utils'
import { DEFAULT_LANG, DEFAULT_THEME, MIN_REQ_TIME_MS, PAGES_CONFIG } from 'client/utils'
import { DataManager } from 'client/data-manager'

import {
  useAppContext,
  usePageStateContext,
  useModalDialogContext,
  usePage,
} from 'client/hooks'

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
  BestOfTheBestPage,
} from 'client/pages'

import {
  getLocalAuthUser,
  getLocalLastUserConfig,
  startUserSocket,
  stopQuestionSocket,
  killRecoverEmailSocket,
  setLocalAuthUser,
} from 'client/services'

import { TopBar } from './TopBar'
import { Footer } from './Footer'
import { AuthInfo } from './AuthInfo'
import AccountActivationMsg from './AccountActivationMsg/account-activation-msg'

import styles from './root-page.module.scss'

const PATHS = Object.keys(PAGES_CONFIG)

const RootPage = () => {
  const { t, i18n } = useTranslation('cat')
  const { pathname, search } = useLocation()
  const { navigateTo, checkQueryParams } = usePage()
  const { displayError } = useSnackBar()

  const { isAppLoading, setIsAppLoading, recoverPassToken, setAuthUser, authUser } =
    useAppContext()

  const { setBrowseQuestionsPageState, setListActiveQuestionId } = usePageStateContext()
  const { showQuestionModal, toggleQuestionModal } = useModalDialogContext()

  const { mutateAsync: authenticate } = useAuthenticateUser({
    url: `/api/${ApiUrlPath.AuthenticateUser}`,
    onSuccess: ({ body, token }) => {
      const { user } = body as { user: IUser }

      const lastUserConfig = getLocalLastUserConfig()
      const html = document.querySelector('html')
      html.setAttribute('data-theme', lastUserConfig?.theme || DEFAULT_THEME)
      i18n.changeLanguage(lastUserConfig?.lang || DEFAULT_LANG)

      if (user.config.confirmed) {
        setBrowseQuestionsPageState(state => ({ ...state, filter: Filter.Answered }))
      }

      setAuthUser(user)
      setLocalAuthUser({ id: user._id.toString(), token })

      if (['/', '/auth'].includes(pathname) || !PATHS.includes(pathname)) {
        navigateTo({ path: '/home' })
      }
    },
    onError: (err: object) => {
      navigateTo({ path: '/auth' })
      if (err && 'error' in err) {
        displayError(err.error as string)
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
        !PATHS.includes(pathname)
      ) {
        setTimeout(() => {
          setIsAppLoading(false)
          navigateTo({ path: '/home' })
        }, MIN_REQ_TIME_MS)
      } else {
        setTimeout(() => {
          setIsAppLoading(false)
        }, MIN_REQ_TIME_MS)
      }
    } else {
      authenticate({ token: { name: X_AUTH_TOKEN, value: token } })
        .then(({ body, token }) => {
          const { user } = body as { user: IUser }
          startUserSocket(user._id.toString())
          setIsAppLoading(false)
        })
        .catch(() => {
          setIsAppLoading(false)
        })
    }
  }, [])

  useEffect(() => {
    if (!recoverPassToken) {
      killRecoverEmailSocket()
    }
  }, [recoverPassToken])

  useEffect(() => {
    if (!['/home', '/browse', '/question'].includes(pathname) || !showQuestionModal) {
      stopQuestionSocket()
    }
  }, [pathname, showQuestionModal])

  useEffect(() => {
    document.title = (PAGES_CONFIG[pathname] || PAGES_CONFIG['/']).title
  }, [pathname])

  useEffect(() => {
    const { questionId } = qs.parse(search.substring(1))
    if (questionId) {
      navigateTo({ path: pathname })
    }
  }, [pathname])

  useEffect(() => {
    const valid = checkQueryParams(pathname, search)
    if (valid) {
      const { _id, questionId } = qs.parse(search.substring(1))
      if (['/home', '/browse'].includes(pathname)) {
        if (questionId) {
          setListActiveQuestionId(questionId as string)
        } else {
          setListActiveQuestionId(null)
        }
      } else if (pathname === '/create') {
        toggleQuestionModal(Boolean(_id))
      }
    }
  }, [search])

  return useMemo(() => {
    if (isAppLoading) {
      return (
        <Loader size="l" verticallyCentered>
          <div style={{ height: '100vh' }} />
        </Loader>
      )
    }

    if (['/', '/auth'].includes(pathname) && authUser) {
      navigateTo({ path: '/home', replace: true })
      return null
    } else if (['/', '/profile', '/settings'].includes(pathname) && !authUser) {
      navigateTo({ path: '/auth', replace: true })
      return null
    }

    const localAuthUser = getLocalAuthUser?.()

    const displayDataManager =
      localAuthUser && localAuthUser.token && Boolean(localAuthUser.isAdmin)

    const displayFooter = pathname !== '/about'

    return (
      <>
        <TopBar>
          <div className={styles.rootPageMainContent}>
            <AuthInfo />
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
              <Route path="/best" element={<BestOfTheBestPage />} />
              {displayDataManager ? (
                <Route path="/data" element={<DataManager />} />
              ) : null}
              <Route path="/" element={null} />
            </Routes>
          </div>
        </TopBar>
        {displayFooter ? <Footer /> : null}
      </>
    )
  }, [pathname, isAppLoading, t])
}

export default RootPage
