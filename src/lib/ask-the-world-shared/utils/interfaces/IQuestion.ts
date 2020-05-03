import IAnswer from './IAnswer'

interface IQuestion {
  _id: any
  no: number
  timestamp: number
  text: string
  answers: IAnswer[]
  options: {
    multipleChoice: boolean
  }
  answeredTimes: number
  meta?: {
    totalVotes: number
  }
}

export default IQuestion
