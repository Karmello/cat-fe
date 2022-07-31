import { AccountStatus } from 'atw-shared'
import { ActionName } from 'utils'

export default (accountStatus: AccountStatus) => ({
  type: ActionName.SetCurrentAccountStatus,
  payload: accountStatus,
})
