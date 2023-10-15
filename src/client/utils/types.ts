import { Error } from 'mongoose'

import { QuestionType } from 'atw-shared/utils'
import { YES, NO, APP_ICONS } from 'client/utils'

export type AuthType = 'TOKEN' | 'CREDENTIALS'

export type QuestionStatsData = {
  no: number
  votes: number
  percentage: number
  chart: {
    x: string
    y: string
  }
}[]

export type YesOrNo = typeof YES | typeof NO

export type AuthenticationFormValues = {
  username: string
  password: string
}

export type RecoverPasswordFormValues = {
  email: string
  newPassword: string
}

export type CreateQuestionFormValues = {
  type: QuestionType
  text: string
  categories: string[]
  numOfOptions: number
  numOfSelectableOptions: number
  rangeOfSelectableOptions: Array<number>
  canBeReanswered: boolean
  options: {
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
    '11': string
    '12': string
    '13': string
    '14': string
    '15': string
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
  dateOfBirth: string | Date | null
  country: string
  sex: string
}

export type UpdatePasswordFormValues = {
  currentPassword: string
  newPassword: string
}

export type UpdateUserDetailsFormValues = {
  email: string
  username: string
  dateOfBirth: string
  country: string
  sex: string
}

export type ApiErrors = {
  [field: string]: Error.ValidatorError
}

export type AppIconName = keyof typeof APP_ICONS
