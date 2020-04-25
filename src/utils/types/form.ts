export type TCreateQuestionFormValues = {
  text: string
  answers: Array<{
    text: string
  }>
  options: {
    multipleChoice: boolean
  }
}

export type TAnswerQuestionFormValues = {
  answers: {
    answer1: boolean
    answer2: boolean
    answer3?: boolean
    answer4?: boolean
    answer5?: boolean
  }
}
