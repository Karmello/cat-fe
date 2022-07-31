import { ActionName } from 'utils'
import { IUser } from 'atw-shared/utils'

export default (data: IUser) => ({
  type: ActionName.StoreProfileData,
  payload: data,
})
