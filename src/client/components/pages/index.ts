import RootPage from './RootPage/RootPage'
import AuthPage from './AuthPage/AuthPage'
import HomePage from './HomePage/HomePage'
import ProfilePage from './ProfilePage/ProfilePage'
import SettingsPage from './SettingsPage/SettingsPage'
import AboutPage from './AboutPage/AboutPage'
import DonationPage from './DonationPage/DonationPage'
import CreateQuestionPage from './CreateQuestionPage/CreateQuestionPage'
import BrowseQuestionsPage from './BrowseQuestionsPage/BrowseQuestionsPage'
import QuestionPage from './QuestionPage/QuestionPage'
import ErrorPage from './ErrorPage/ErrorPage'

import { PageKey, TPageConfig } from 'utils/index'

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
  [PageKey.DonationPage]: {
    key: PageKey.DonationPage,
    path: '/donation',
    component: DonationPage,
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
