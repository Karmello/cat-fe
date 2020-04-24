import { T_Page, T_QuestionModel } from 'utils/index'

export type T_Action = {
  type: string
  payload: any
}

export type T_Store = {
  environment?: {
    NODE_ENV: string
    REACT_APP_ENV: string
  }
  configuration: {
    serverSideRendered: boolean
  }
  app?: {
    currentPageKey: T_Page
    isLoading: boolean
  }
  form?: {}
  remoteData?: {
    question?: T_QuestionModel
  }
}
