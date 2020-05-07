import { IQuestion, IUser } from 'shared/utils/index'
import { TPage } from 'utils/index'

export type TAction = {
  type: string
  payload: any
}

export type TRemoteData = {
  user?: IUser
  freshQuestion?: IQuestion
  questions: {
    count: number
    data: IQuestion[]
  }
}

export type TStore = {
  environment?: {
    NODE_ENV: string
    REACT_APP_ENV: string
  }
  configuration: {
    serverSideRendered: boolean
    authToken?: string
  }
  app?: {
    currentPageKey: TPage
    isLoading: boolean
    appModalQuestionId: string
    showNoAccessModal: boolean
    error: boolean
  }
  form?: {}
  remoteData?: TRemoteData
}
