import { IQuestion, IUser, IStats } from 'atw-shared/utils'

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
