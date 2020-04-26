export type TNewQuestionFormValues = {
  text: string
  answers: Array<{
    text: string
  }>
  options: {
    multipleChoice: boolean
  }
}

export type TExistingQuestionFormValues = {
  answers: Array<{
    selected: boolean
  }>
  answer: string
}
