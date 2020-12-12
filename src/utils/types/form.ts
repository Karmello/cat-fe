import { Filter } from 'shared/utils/index'
import { SortBy } from 'utils/index'

export type TAuthenticationFormValues = {
  username: string
  password: string
}

export type TSaveUserFormValues = {
  email: string
  username: string
  password?: string
  dateOfBirth: string
  country: string
  sex: string
}

export type TUpdatePasswordFormValues = {
  currentPassword: string
  newPassword: string
}

export type TCreateQuestionFormValues = {
  text: string
  answers: { text: string }[]
  options: {
    multipleChoice: boolean
    maxSelectable: number
  }
}

export type TAnswerQuestionFormValues = {
  answers: { selected: boolean }[]
  answer: string
}

export type TBrowseQuestionsFormValues = {
  filter: Filter
  sortBy: SortBy
  keywords: string
  keywordsMode: string
}
