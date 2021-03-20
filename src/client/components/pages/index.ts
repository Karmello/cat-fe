import RootPage from './RootPage/RootPage'
import AuthPage from './AuthPage/AuthPage'
import HomePage from './HomePage/HomePage'
import ProfilePage from './ProfilePage/ProfilePage'
import SettingsPage from './SettingsPage/SettingsPage'
import DonationPage from './DonationPage/DonationPage'
import CreateQuestionPage from './CreateQuestionPage/CreateQuestionPage'
import BrowseQuestionsPage from './BrowseQuestionsPage/BrowseQuestionsPage'
import QuestionPage from './QuestionPage/QuestionPage'
import ErrorPage from './ErrorPage/ErrorPage'

import { PageKey, TPage } from 'utils/index'

const config = {
  [PageKey.RootPage]: {
    key: PageKey.RootPage,
    path: '/',
    component: RootPage,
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
  },
  [PageKey.SettingsPage]: {
    key: PageKey.SettingsPage,
    path: '/settings',
    component: SettingsPage,
  },
  [PageKey.DonationPage]: {
    key: PageKey.DonationPage,
    path: '/donation',
    component: DonationPage,
    allowWithoutAuth: true,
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
    allowWithoutAuth: true,
    wide: true,
  },
  [PageKey.ErrorPage]: {
    key: PageKey.ErrorPage,
    path: '/error',
    component: ErrorPage,
    disableInitialLoadEnter: true,
  },
}

export default config as { [key: string]: TPage }
