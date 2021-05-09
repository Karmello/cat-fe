interface IQuestion {
  _id: any
  creatorId: any
  createdAt: number
  text: string
  answers: string[]
  options: {
    multipleChoice: boolean
    maxSelectable: number
  }
  meta: {
    totalSubmissions: number
    didAuthUserSubmitted: number
  }
}

export default IQuestion
