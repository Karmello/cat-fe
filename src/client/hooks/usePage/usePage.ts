import find from 'lodash/find'
import qs from 'qs'

import { getHistory } from 'client/setup/render'
import { PageKey, PageConfig } from 'client/utils'

export default () => {
  const config = {
    [PageKey.RootPage]: {
      path: '/',
    },
    [PageKey.AuthPage]: {
      path: '/auth',
      style: {
        minHeight: '1200px',
      },
    },
    [PageKey.HomePage]: {
      path: '/home',
      style: {
        minHeight: '2000px',
      },
    },
    [PageKey.ProfilePage]: {
      path: '/profile',
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.SettingsPage]: {
      path: '/settings',
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.AboutPage]: {
      path: '/about',
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.CreateQuestionPage]: {
      path: '/create',
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.BrowseQuestionsPage]: {
      path: '/browse',
      style: {
        minHeight: '2400px',
      },
    },
    [PageKey.RandomQuestionPage]: {
      path: '/random',
      style: {
        minHeight: '1000px',
      },
    },
    [PageKey.QuestionPage]: {
      path: '/question',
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
