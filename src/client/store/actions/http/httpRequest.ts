import { ActionName } from 'client/utils'

export default payload => ({
  type: ActionName.HttpRequest,
  payload,
})
