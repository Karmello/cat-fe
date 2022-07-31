import { IQuestion, IUser, IStats } from 'atw-shared/utils'

import type ProfileData from './ProfileData'

type ApiData = {
  user?: IUser
  profileData?: ProfileData
  question?: IQuestion
  questions: {
    count: number
    data: IQuestion[]
  }
  stats: IStats
}

export default ApiData
