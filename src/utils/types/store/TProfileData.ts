import { IUser } from 'atw-shared'

type TProfileData = {
  count: {
    questions: number
    answers: number
  }
  user: IUser
}

export default TProfileData
