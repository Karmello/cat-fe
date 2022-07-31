import { AccountStatus } from 'atw-shared/utils'
import { ActionName } from 'client/utils'

export default (accountStatus: AccountStatus) => ({
  type: ActionName.SetCurrentAccountStatus,
  payload: accountStatus,
})
