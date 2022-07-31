type TCreateQuestionFormValues = {
  text: string
  answers: { text: string }[]
  options: {
    multipleChoice: boolean
    maxSelectable: number
  }
}

export default TCreateQuestionFormValues
