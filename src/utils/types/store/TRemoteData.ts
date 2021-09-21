import { IQuestion, IUser, IStats } from 'shared/utils/index'

import type TProfileData from './TProfileData'

type TRemoteData = {
  user?: IUser
  profileData?: TProfileData
  question?: IQuestion
  questions: {
    count: number
    data: IQuestion[]
  }
  stats: IStats
}

export default TRemoteData
