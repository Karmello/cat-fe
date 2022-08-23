import { IQuestion, IUser, IStats } from 'atw-shared/utils'

type ApiData = {
  user?: IUser
  question?: IQuestion
  questions: {
    count: number
    data: IQuestion[]
  }
  stats: IStats
}

export default ApiData
