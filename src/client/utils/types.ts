import { Filter, IQuestion, IUser, AccountStatus, AppMsgType } from 'atw-shared/utils'
import { YES, NO, PageKey, ModalName } from 'client/utils'

export type QuestionStatsData = {
  no: number
  votes: number
  percentage: number
  chart: {
    x: string
    y: string
    label: string
  }
}[]

export type YesOrNo = typeof YES | typeof NO

export type AuthenticationFormValues = {
  username: string
  password: string
}

export type CreateQuestionFormValues = {
  categories: string[]
  text: string
  answers: {
    '1': string
    '2': string
    '3': string
    '4': string
    '5': string
    '6': string
    '7': string
    '8': string
    '9': string
    '10': string
  }
  numOfAnswers: number
  exactNumOfVotes: boolean
  numOfVotes: {
    exact: number
    min: number
    max: number
  }
}

export type QuestionSubmitFormValues = {
  votes: Record<number, boolean>
}

export type BrowseQuestionsFormValues = {
  categories: string[]
  search: string
}

export type RegisterFormValues = {
  email: string
  username: string
  password: string
  dateOfBirth: string
  country: string
  sex: string
}

export type UpdatePasswordFormValues = {
  currentPassword: string
  newPassword: string
}

export type UpdateUserDetailsFormValues = {
  username: string
  dateOfBirth: string
  country: string
  sex: string
}

export type Action = {
  type: string
  payload: {
    accountStatus: AccountStatus
  } & {
    question: IQuestion
  } & {
    user: IUser
  } & {
    modalConfig: {
      name: ModalName
      open: boolean
      questionId?: string
      questionNo?: number
    }
  } & {
    snackBarConfig: {
      type: AppMsgType
      msg: string
      link: { text: string; href: string }
    }
  } & {
    pageConfig: {
      pageKey: PageKey
      config: Record<string, unknown>
    }
  }
}

export type State = {
  environment: EnvState
  configuration?: {
    serverSideRendered: boolean
  }
  api: ApiState
  app: AppState
  modal: ModalState
  page: PageState
}

export type ModalState = {
  [ModalName.QuestionModal]: { open: boolean; questionId?: string; questionNo?: number }
  [ModalName.DeleteAccountModal]: { open: boolean }
  [ModalName.DeleteQuestionModal]: { open: boolean }
  [ModalName.TerminateQuestionModal]: { open: boolean }
  [ModalName.NoAccessModal]: { open: boolean }
  [ModalName.ReportQuestionModal]: { open: boolean }
}

export type PageState = {
  [PageKey.BrowseQuestionsPage]: {
    tab: Filter
    user: {
      id: string
      username: string
    } | null
    pageNo: number
    categories: string[]
    search: string
  }
  [PageKey.SettingsPage]: {
    tabNo: number
  }
}

export type EnvState = {
  NODE_ENV: string
  APP_ENV: string
  APP_LANG: string
  API_URL: string
  API_PATH: string
  AWS_BUCKET_URL: string
  AWS_REGION: string
  AWS_BUCKET_NAME: string
  AWS_ACCESS_KEY_ID: string
  AWS_SECRET_ACCESS_KEY: string
  FULL_ACCOUNT_PAYMENT_LINK: string
  DONATION_PAYMENT_LINK: string
}

export type ApiState = {
  user: IUser
  newQuestion: IQuestion
}

export type AppState = {
  accountStatus: AccountStatus
  snackBar: {
    type: AppMsgType
    msg: string
    link?: {
      text: string
      href: string
    }
  }
}
