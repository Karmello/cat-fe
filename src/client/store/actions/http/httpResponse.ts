import { ActionName } from 'client/utils'

export default payload => ({
  type: ActionName.HttpResponse,
  payload,
})
