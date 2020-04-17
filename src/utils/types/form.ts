export type T_NewQuestionFormValues = {
  question: string
  answers: {
    answer1: string
    answer2: string
    answer3?: string
    answer4?: string
    answer5?: string
  }
  options: {
    multipleChoice: boolean
  }
}
