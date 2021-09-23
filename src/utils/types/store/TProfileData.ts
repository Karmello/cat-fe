import { IUser } from 'shared/utils/index'

type TProfileData = {
  count: {
    questions: number
    answers: number
  }
  user: IUser
}

export default TProfileData
