export type TNewQuestionFormValues = {
  text: string
  answers: { text: string }[]
  options: {
    multipleChoice: boolean
  }
}

export type TExistingQuestionFormValues = {
  answers: { selected: boolean }[]
  answer: string
}
