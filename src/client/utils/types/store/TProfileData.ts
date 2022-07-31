import { IUser } from 'atw-shared/utils'

type TProfileData = {
  count: {
    questions: number
    answers: number
  }
  user: IUser
}

export default TProfileData
