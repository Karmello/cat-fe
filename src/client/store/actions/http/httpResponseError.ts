import { ActionName } from 'utils'

export default err => ({
  type: ActionName.HttpResponseError,
  payload: err,
})
