import { ActionName } from 'client/utils'

export default (isMakingRequest: boolean) => ({
  type: ActionName.ToggleMakingRequest,
  payload: isMakingRequest,
})
