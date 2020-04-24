import { PageKey } from 'utils/index'

import RootPage from './RootPage/index'
import CreateQuestionPage from './CreateQuestionPage/index'
import BrowseQuestionsPage from './BrowseQuestionsPage/index'

const config = {
  [PageKey.RootPage]: {
    path: '/',
    Component: RootPage,
  },
  [PageKey.CreateQuestionPage]: {
    path: '/ask',
    Component: CreateQuestionPage,
  },
  [PageKey.BrowseQuestionsPage]: {
    path: '/answer',
    Component: BrowseQuestionsPage,
  },
}

export default config
