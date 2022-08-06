import {
  RootPage,
  AuthPage,
  HomePage,
  ProfilePage,
  SettingsPage,
  AboutPage,
  CreateQuestionPage,
  BrowseQuestionsPage,
  QuestionPage,
  ErrorPage,
} from 'client/pages'

import { PageKey, PageConfig } from 'client/utils'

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

export default config as { [key: string]: PageConfig }
