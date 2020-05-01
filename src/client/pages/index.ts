import RootPage from './RootPage/index'
import CreateQuestionPage from './CreateQuestionPage/index'
import BrowseQuestionsPage from './BrowseQuestionsPage/index'
import ErrorPage from './ErrorPage/index'

import { PageKey } from 'utils/index'

const config = {
  [PageKey.RootPage]: {
    key: PageKey.RootPage,
    path: '/',
    component: RootPage,
  },
  [PageKey.ErrorPage]: {
    key: PageKey.ErrorPage,
    path: '/',
    component: ErrorPage,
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
}

export default config
