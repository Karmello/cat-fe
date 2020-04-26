export type TQuestionModel = {
  _id: string
  text: string
  answers: Array<{
    _id: string
    text: string
    votes: Array<string>
  }>
  options: {
    multipleChoice: boolean
  }
}
