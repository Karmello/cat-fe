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
} from 'client/pages'

export default () => {
  const config = {
    [PageKey.RootPage]: {
      path: '/',
      component: RootPage,
    },
    [PageKey.AuthPage]: {
      path: '/auth',
      component: AuthPage,
      style: {
        minHeight: '1200px',
      },
    },
    [PageKey.HomePage]: {
      path: '/home',
      component: HomePage,
      style: {
        minHeight: '2000px',
      },
    },
    [PageKey.ProfilePage]: {
      path: '/profile',
      component: ProfilePage,
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.SettingsPage]: {
      path: '/settings',
      component: SettingsPage,
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.AboutPage]: {
      path: '/about',
      component: AboutPage,
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.CreateQuestionPage]: {
      path: '/create',
      component: CreateQuestionPage,
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.BrowseQuestionsPage]: {
      path: '/browse',
      component: BrowseQuestionsPage,
      style: {
        minHeight: '2400px',
      },
    },
    [PageKey.RandomQuestionPage]: {
      path: '/random',
      component: RandomQuestionPage,
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.QuestionPage]: {
      path: '/question',
      component: QuestionPage,
      style: {
        minHeight: '1000px',
      },
    },
  } as { [key: string]: PageConfig }

  const getPageByKey = (pageKey: PageKey): PageConfig => {
    return config[String(pageKey)]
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
    navigateTo,
    config,
  }
}
