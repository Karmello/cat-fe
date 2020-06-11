export type TAuthenticationFormValues = {
  username: string
  password: string
}

export type TRegistrationFormValues = {
  email: string
  username: string
  password: string
  dateOfBirth: string
  country: string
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
