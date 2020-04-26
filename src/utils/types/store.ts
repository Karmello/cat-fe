import { TPage, TQuestionModel } from 'utils/index'

export type TAction = {
  type: string
  payload: any
}

export type TStore = {
  environment?: {
    NODE_ENV: string
    REACT_APP_ENV: string
  }
  configuration: {
    serverSideRendered: boolean
  }
  app?: {
    currentPageKey: TPage
    isLoading: boolean
  }
  form?: {}
  remoteData?: {
    freshQuestion?: TQuestionModel
    questions: {
      count: number
      data: Array<TQuestionModel>
    }
  }
}
