import { IQuestion } from 'shared/utils/index'
import { TPage } from 'utils/index'

export type TAction = {
  type: string
  payload: any
}

export type TRemoteData = {
  freshQuestion?: IQuestion
  questions: {
    count: number
    data: Array<IQuestion>
  }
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
    appModalQuestionId: string
    error: boolean
  }
  form?: {}
  remoteData?: TRemoteData
}
