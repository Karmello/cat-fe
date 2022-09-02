import { AppResType } from 'atw-shared/utils'
import { ActionName } from 'client/utils'

export default (
  type: AppResType = null,
  msg = '',
  link: { text: string; href: string } = null
) => ({
  type: ActionName.ToggleSnackBar,
  payload: { type, msg, link },
})
