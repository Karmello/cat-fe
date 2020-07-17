import {
  TPage,
  TAuthenticationFormValues,
  TSaveUserFormValues,
  TNewQuestionFormValues,
  TExistingQuestionFormValues,
  FormName,
  AppSnackBarType,
} from 'utils/index'

import { IQuestion, IUser } from 'shared/utils/index'

export type TAction = {
  type: string
  payload?: any
}

export type TRemoteData = {
  user?: IUser
  profileUser?: IUser
  freshQuestion?: IQuestion
  questions: {
    count: number
    data: IQuestion[]
  }
}

export type TForm = {
  [FormName.AuthenticationForm]?: {
    values: TAuthenticationFormValues
  }
  [FormName.SaveUserForm]?: {
    values: TSaveUserFormValues
  }
  [FormName.NewQuestionForm]?: {
    values: TNewQuestionFormValues
  }
  [FormName.ExistingQuestionForm]?: {
    values: TExistingQuestionFormValues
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
  app?: {
    currentPageKey: TPage
    isLoading: boolean
    appModalQuestionId: string
    showNoAccessModal: boolean
    snackBar: {
      type?: AppSnackBarType
      msg?: string
    }
  }
  form?: TForm
  remoteData?: TRemoteData
}
