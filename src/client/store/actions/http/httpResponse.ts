import { ActionName } from 'utils'

export default payload => ({
  type: ActionName.HttpResponse,
  payload,
})
