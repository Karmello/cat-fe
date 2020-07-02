import { ActionName, AppSnackBarType } from 'utils/index'

export default (type: AppSnackBarType = null, msg: string = '') => ({
  type: ActionName.ToggleSnackBar,
  payload: { type, msg },
})
