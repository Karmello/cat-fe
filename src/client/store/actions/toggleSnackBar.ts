import { AppMsgType } from 'atw-shared/utils'
import { ActionName } from 'client/utils'

export default (
  type: AppMsgType = null,
  msg = '',
  link: { text: string; href: string } = null
) => ({
  type: ActionName.ToggleSnackBar,
  payload: {
    snackBarConfig: { type, msg, link },
  },
})
