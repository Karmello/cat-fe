import { ActionName } from 'utils/index'

export default payload => ({
  type: ActionName.HttpRequest,
  payload,
})
