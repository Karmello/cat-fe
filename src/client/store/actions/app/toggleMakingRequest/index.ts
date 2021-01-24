import { ActionName } from 'utils/index'

export default (isMakingRequest: boolean) => ({
  type: ActionName.ToggleMakingRequest,
  payload: isMakingRequest,
})
