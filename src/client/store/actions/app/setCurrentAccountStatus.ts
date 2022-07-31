import { AccountStatus } from 'atw-shared/utils'
import { ActionName } from 'utils'

export default (accountStatus: AccountStatus) => ({
  type: ActionName.SetCurrentAccountStatus,
  payload: accountStatus,
})
