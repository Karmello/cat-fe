import {
  TPage,
  TAuthenticationFormValues,
  TBrowseQuestionsFormValues,
  TSaveUserFormValues,
  TCreateQuestionFormValues,
  TAnswerQuestionFormValues,
  TUpdatePasswordFormValues,
  FormName,
  AppSnackBarType,
} from 'utils/index'

import { IQuestion, IUser } from 'shared/utils/index'

export type TAction = {
  type: string
  payload?: any
}

export type TApp = {
  currentPageKey: TPage
  isLoading: boolean
  currentQuestionId: string
  showNoAccessModal: boolean
  snackBar: {
    type?: AppSnackBarType
    msg?: string
  }
}

export type TRemoteData = {
  user?: IUser
  profileUser?: IUser
  freshQuestion?: IQuestion
  questions: {
    count: number
    data: IQuestion[]
  }
  stats: {
    count: {
      users: number
      questions: number
    }
  }
}

export type TForm = {
  [FormName.AuthenticationForm]?: {
    values: TAuthenticationFormValues
  }
  [FormName.BrowseQuestionsForm]?: {
    values: TBrowseQuestionsFormValues
  }
  [FormName.AnswerQuestionForm]?: {
    values: TAnswerQuestionFormValues
  }
  [FormName.CreateQuestionForm]?: {
    values: TCreateQuestionFormValues
  }
  [FormName.SaveUserForm]?: {
    values: TSaveUserFormValues
  }
  [FormName.UpdatePasswordForm]?: {
    values: TUpdatePasswordFormValues
  }
}

export type TStore = {
  environment?: {
    NODE_ENV: string
    REACT_APP_ENV: string
    PUBLIC_URL: string
    API_URL: string
    AWS_BUCKET_URL: string
    AWS_REGION: string
    AWS_BUCKET_NAME: string
    AWS_ACCESS_KEY_ID: string
    AWS_SECRET_ACCESS_KEY: string
  }
  configuration: {
    serverSideRendered: boolean
    authToken?: string
  }
  app?: TApp
  form?: TForm
  remoteData?: TRemoteData
}
