import { IQuestion, IUser, IStats, AppError } from 'shared/utils/index'
import { TBrowseQuestionsFormValues, FormName, AppSnackBarType, PageKey } from 'utils/index'

export type TAction = {
  type: string
  payload?: any
}

export type TApp = {
  isLoading: boolean
  isMakingRequest: boolean
  currentPageKey: PageKey
  snackBar: {
    type?: AppSnackBarType
    msg?: string
  }
  error: AppError
}

export type TProfileData = {
  count: {
    questions: number
  }
  user: IUser
}

export type TRemoteData = {
  user?: IUser
  profileData?: TProfileData
  newQuestion?: IQuestion
  questions: {
    count: number
    data: IQuestion[]
  }
  stats: IStats
}

export type TModal = {
  [key: string]: {
    open: boolean
    questionId?: string
  }
}

export type TForm = {
  [FormName.BrowseQuestionsForm]?: TBrowseQuestionsFormValues
}

export type T_Env = {
  NODE_ENV: string
  REACT_APP_ENV: string
  PUBLIC_URL: string
  API_PATH: string
  API_URL: string
  AWS_BUCKET_URL: string
  AWS_REGION: string
  AWS_BUCKET_NAME: string
  AWS_ACCESS_KEY_ID: string
  AWS_SECRET_ACCESS_KEY: string
}

export type TStore = {
  environment?: T_Env
  configuration: {
    serverSideRendered: boolean
    authToken?: string
  }
  app?: TApp
  modal?: TModal
  form?: TForm
  remoteData?: TRemoteData
}
