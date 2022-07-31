import RootPage from 'client/components/RootPage/root-page'
import AuthPage from 'client/components/AuthPage/auth-page'
import HomePage from 'client/components/HomePage/home-page'
import ProfilePage from 'client/components/ProfilePage/profile-page'
import SettingsPage from 'client/components/SettingsPage/settings-page'
import AboutPage from 'client/components/AboutPage/about-page'
import CreateQuestionPage from 'client/components/CreateQuestionPage/create-question-page'
import BrowseQuestionsPage from 'client/components/BrowseQuestionsPage/browse-questions-page'
import QuestionPage from 'client/components/QuestionPage/question-page'
import ErrorPage from 'client/components/ErrorPage/error-page'

import { PageKey, TPageConfig } from 'client/utils'

const config = {
  [PageKey.RootPage]: {
    key: PageKey.RootPage,
    path: '/',
    component: RootPage,
    disableOnInitEnter: true,
  },
  [PageKey.AuthPage]: {
    key: PageKey.AuthPage,
    path: '/auth',
    component: AuthPage,
  },
  [PageKey.HomePage]: {
    key: PageKey.HomePage,
    path: '/home',
    component: HomePage,
  },
  [PageKey.ProfilePage]: {
    key: PageKey.ProfilePage,
    path: '/profile',
    component: ProfilePage,
    authRequired: true,
  },
  [PageKey.SettingsPage]: {
    key: PageKey.SettingsPage,
    path: '/settings',
    component: SettingsPage,
    authRequired: true,
  },
  [PageKey.AboutPage]: {
    key: PageKey.AboutPage,
    path: '/about',
    component: AboutPage,
  },
  [PageKey.CreateQuestionPage]: {
    key: PageKey.CreateQuestionPage,
    path: '/create',
    component: CreateQuestionPage,
  },
  [PageKey.BrowseQuestionsPage]: {
    key: PageKey.BrowseQuestionsPage,
    path: '/browse',
    component: BrowseQuestionsPage,
  },
  [PageKey.QuestionPage]: {
    key: PageKey.QuestionPage,
    path: '/question',
    component: QuestionPage,
    disableRedirectToAuth: true,
  },
  [PageKey.ErrorPage]: {
    key: PageKey.ErrorPage,
    path: '/error',
    component: ErrorPage,
    disableOnInitEnter: true,
  },
}

export default config as { [key: string]: TPageConfig }
