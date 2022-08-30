import { ActionName, AppSnackBarType } from 'client/utils'

export default (
  type: AppSnackBarType = null,
  msg = '',
  link: { text: string; href: string } = null
) => ({
  type: ActionName.ToggleSnackBar,
  payload: { type, msg, link },
})
