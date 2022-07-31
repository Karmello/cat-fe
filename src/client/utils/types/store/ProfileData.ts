import { IUser } from 'atw-shared/utils'

type ProfileData = {
  count: {
    questions: number
    answers: number
  }
  user: IUser
}

export default ProfileData
