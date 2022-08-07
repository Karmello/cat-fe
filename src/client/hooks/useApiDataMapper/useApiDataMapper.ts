import { IUser, AccountStatus } from 'atw-shared/utils'

export default () => {
  const getAccountStatus = (user: IUser) => {
    let accountStatus = AccountStatus.UNKNOWN

    if (user) {
      if (user.config.payment) {
        accountStatus = AccountStatus.PAID
      } else if (user.config.confirmed) {
        accountStatus = AccountStatus.CONFIRMED
      } else {
        accountStatus = AccountStatus.CREATED
      }
    }

    return accountStatus
  }

  return {
    getAccountStatus,
  }
}
