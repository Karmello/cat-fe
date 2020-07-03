export type TAuthenticationFormValues = {
  username: string
  password: string
}

export type TSaveUserFormValues = {
  email: string
  username: string
  password: string
  dateOfBirth: string
  country: string
}

export type TChangePasswordFormValues = {
  currentPassword: string
  newPassword: string
}

export type TNewQuestionFormValues = {
  text: string
  answers: { text: string }[]
  options: {
    multipleChoice: boolean
    maxSelectable: number
  }
}

export type TExistingQuestionFormValues = {
  answers: { selected: boolean }[]
  answer: string
}
