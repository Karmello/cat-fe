import { IQuestion, IUser, IStats } from 'shared/utils/index'

import type TProfileData from './TProfileData'

type TRemoteData = {
  user?: IUser
  profileData?: TProfileData
  newQuestion?: IQuestion
  questions: {
    count: number
    data: IQuestion[]
  }
  topQuestions: {
    count: number
    data: IQuestion[]
  }
  stats: IStats
}

export default TRemoteData
