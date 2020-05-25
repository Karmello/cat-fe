import { ActionName } from 'utils/index'

export default err => ({
  type: ActionName.HttpResponseError,
  payload: err,
})
