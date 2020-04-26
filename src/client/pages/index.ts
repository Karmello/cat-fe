import RootPage from './RootPage/index'
import CreateQuestionPage from './CreateQuestionPage/index'
import BrowseQuestionsPage from './BrowseQuestionsPage/index'
import QuestionPage from './QuestionPage/index'
import ErrorPage from './ErrorPage/index'

import { PageKey } from 'utils/index'

const config = {
  [PageKey.RootPage]: {
    path: '/',
    component: RootPage,
  },
  [PageKey.CreateQuestionPage]: {
    path: '/create',
    component: CreateQuestionPage,
  },
  [PageKey.BrowseQuestionsPage]: {
    path: '/browse',
    component: BrowseQuestionsPage,
  },
  [PageKey.QuestionPage]: {
    path: '/question',
    component: QuestionPage,
  },
  [PageKey.ErrorPage]: {
    path: '/error',
    component: ErrorPage,
  },
}

export default config
