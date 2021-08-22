import { ActionName, AccountStatus } from 'utils/index'

export default (accountStatus: AccountStatus) => ({
  type: ActionName.SetCurrentAccountStatus,
  payload: accountStatus,
})
