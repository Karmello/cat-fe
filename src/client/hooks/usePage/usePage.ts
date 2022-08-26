import find from 'lodash/find'
import qs from 'qs'

import { getHistory } from 'client/setup/render'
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
  RandomQuestionPage,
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
      style: {
        minHeight: '1200px',
      },
    },
    [PageKey.HomePage]: {
      key: PageKey.HomePage,
      path: '/home',
      component: HomePage,
      style: {
        minHeight: '2000px',
      },
    },
    [PageKey.ProfilePage]: {
      key: PageKey.ProfilePage,
      path: '/profile',
      component: ProfilePage,
      authRequired: true,
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.SettingsPage]: {
      key: PageKey.SettingsPage,
      path: '/settings',
      component: SettingsPage,
      authRequired: true,
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.AboutPage]: {
      key: PageKey.AboutPage,
      path: '/about',
      component: AboutPage,
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.CreateQuestionPage]: {
      key: PageKey.CreateQuestionPage,
      path: '/create',
      component: CreateQuestionPage,
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.BrowseQuestionsPage]: {
      key: PageKey.BrowseQuestionsPage,
      path: '/browse',
      component: BrowseQuestionsPage,
      style: {
        minHeight: '2400px',
      },
    },
    [PageKey.RandomQuestionPage]: {
      key: PageKey.RandomQuestionPage,
      path: '/random',
      component: RandomQuestionPage,
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.QuestionPage]: {
      key: PageKey.QuestionPage,
      path: '/question',
      component: QuestionPage,
      disableRedirectToAuth: true,
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.ErrorPage]: {
      key: PageKey.ErrorPage,
      path: '/error',
      component: ErrorPage,
      disableOnInitEnter: true,
      style: {
        minHeight: '1000px',
      },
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
    const { push, replace } = getHistory()
    let path = getPageByKey(pageKey).path
    if (query) path += `?${qs.stringify(query)}`

    if (replaceInHistory) {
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
