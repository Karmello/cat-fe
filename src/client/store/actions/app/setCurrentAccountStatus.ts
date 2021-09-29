import { AccountStatus } from 'shared/utils/index'
import { ActionName } from 'utils/index'

export default (accountStatus: AccountStatus) => ({
  type: ActionName.SetCurrentAccountStatus,
  payload: accountStatus,
})
