import { PageKey } from 'utils/index'

import RootPage from './RootPage/index'
import CreateQuestionPage from './CreateQuestionPage/index'
import BrowseQuestionsPage from './BrowseQuestionsPage/index'
import QuestionPage from './QuestionPage/index'

const config = {
  [PageKey.RootPage]: {
    path: '/',
    component: RootPage,
  },
  [PageKey.CreateQuestionPage]: {
    path: '/ask',
    component: CreateQuestionPage,
  },
  [PageKey.BrowseQuestionsPage]: {
    path: '/answer',
    component: BrowseQuestionsPage,
  },
  [PageKey.QuestionPage]: {
    path: '/question',
    component: QuestionPage,
  },
}

export default config
