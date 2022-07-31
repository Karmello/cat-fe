import { ActionName } from 'utils'

export default (token: string) => ({
  type: ActionName.StoreAuthToken,
  payload: token,
})
