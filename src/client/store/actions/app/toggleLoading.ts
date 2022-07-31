import { ActionName } from 'utils'

export default (isLoading: boolean) => ({
  type: ActionName.ToggleLoading,
  payload: isLoading,
})
