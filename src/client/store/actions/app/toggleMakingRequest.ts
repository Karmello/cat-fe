import { ActionName } from 'utils'

export default (isMakingRequest: boolean) => ({
  type: ActionName.ToggleMakingRequest,
  payload: isMakingRequest,
})
