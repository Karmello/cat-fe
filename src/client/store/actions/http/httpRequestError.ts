import { ActionName } from 'utils/index'

export default err => ({
  type: ActionName.HttpRequestError,
  payload: err,
})
