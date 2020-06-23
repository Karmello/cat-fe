import { ActionName } from 'utils/index'
import { IUser } from 'shared/utils/index'

export default (data: IUser) => ({
  type: ActionName.StoreProfileUser,
  payload: data,
})
