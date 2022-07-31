import { AccountStatus } from 'shared/utils'
import { ActionName } from 'utils'

export default (accountStatus: AccountStatus) => ({
  type: ActionName.SetCurrentAccountStatus,
  payload: accountStatus,
})
