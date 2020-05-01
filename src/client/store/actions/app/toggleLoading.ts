import { ActionName } from 'utils/index'

export default (isLoading: boolean) => ({
  type: ActionName.ToggleLoading,
  payload: isLoading,
})
