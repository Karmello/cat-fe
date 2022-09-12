import { ActionName } from 'client/utils'
import { IUser } from 'atw-shared/utils'

export default (user: IUser) => ({
  type: ActionName.SetUser,
  payload: {
    user,
  },
})
