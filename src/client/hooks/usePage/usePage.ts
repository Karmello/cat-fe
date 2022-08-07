import find from 'lodash/find'
import qs from 'qs'

import { getHistory } from 'client/setup/render'
import { getStore } from 'client/store'
import { PageKey, PageConfig } from 'client/utils'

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

export default () => {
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
  } as { [key: string]: PageConfig }

  const getPageByKey = (pageKey: PageKey): PageConfig => {
    return config[String(pageKey)]
  }

  const getPageByPath = (path: string): PageConfig => {
    return find(config, page => page.path === path)
  }

  const navigateTo = (
    pageKey: PageKey,
    query?: { [key: string]: string },
    replaceInHistory?: boolean
  ) => {
    const { app } = getStore().getState()

    const { push, replace } = getHistory()
    let path = getPageByKey(pageKey).path
    if (query) path += `?${qs.stringify(query)}`

    if ((app && app.currentPageKey === pageKey) || replaceInHistory) {
      replace(path)
    } else {
      push(path)
    }
  }

  return {
    getPageByKey,
    getPageByPath,
    navigateTo,
    config,
  }
}
