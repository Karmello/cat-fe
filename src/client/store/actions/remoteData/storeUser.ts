import { ActionName } from 'utils'
import { IUser } from 'shared/utils'

export default (data: IUser) => ({
  type: ActionName.StoreUser,
  payload: data,
})
