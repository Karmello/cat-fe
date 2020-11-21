import { ActionName } from 'utils/index'

export default (token: string) => ({
  type: ActionName.StoreAuthToken,
  payload: token,
})
