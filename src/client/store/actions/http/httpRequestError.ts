import { ActionName } from 'client/utils'

export default err => ({
  type: ActionName.HttpRequestError,
  payload: err,
})
