type CreateQuestionFormValues = {
  text: string
  answers: { text: string }[]
  options: {
    multipleChoice: boolean
    maxSelectable: number
  }
}

export default CreateQuestionFormValues
