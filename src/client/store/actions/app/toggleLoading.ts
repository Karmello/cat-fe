import { ActionName } from 'client/utils'

export default (isLoading: boolean) => ({
  type: ActionName.ToggleLoading,
  payload: isLoading,
})
