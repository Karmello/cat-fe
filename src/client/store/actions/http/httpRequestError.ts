import { ActionName } from 'utils'

export default err => ({
  type: ActionName.HttpRequestError,
  payload: err,
})
