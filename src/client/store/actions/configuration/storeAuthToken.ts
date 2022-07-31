import { ActionName } from 'client/utils'

export default (token: string) => ({
  type: ActionName.StoreAuthToken,
  payload: token,
})
