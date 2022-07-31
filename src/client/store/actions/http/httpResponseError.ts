import { ActionName } from 'client/utils'

export default err => ({
  type: ActionName.HttpResponseError,
  payload: err,
})
