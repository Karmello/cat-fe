import { ActionName } from 'utils/index'

export default (show: boolean) => ({
  type: ActionName.ToggleNoAccessModal,
  payload: show,
})
