import { ActionName, AppSnackBarType } from 'utils/index'

export default (type: AppSnackBarType = null, msg = '', link: { text: string; href: string } = null) => ({
  type: ActionName.ToggleSnackBar,
  payload: { type, msg, link },
})
