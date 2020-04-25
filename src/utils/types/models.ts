type T_AnswerModel = {
  text: string
  votes: number
}

export type T_QuestionModel = {
  _id?: string
  text: string
  answers: {
    answer1: T_AnswerModel
    answer2: T_AnswerModel
    answer3?: T_AnswerModel
    answer4?: T_AnswerModel
    answer5?: T_AnswerModel
  }
  options: {
    multipleChoice: boolean
  }
}
