import { ActionName } from 'utils'
import { IUser } from 'atw-shared'

export default (data: IUser) => ({
  type: ActionName.StoreProfileData,
  payload: data,
})
