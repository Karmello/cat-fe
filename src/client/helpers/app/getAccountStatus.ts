import { IUser, AccountStatus } from 'shared/utils/index'

export default (user: IUser) => {
  let accountStatus = AccountStatus.UNKNOWN

  if (user) {
    if (user.config.payment) {
      if (user.config.payment.status === AccountStatus.FREE) {
        accountStatus = AccountStatus.FREE
      } else {
        accountStatus = AccountStatus.PAID
      }
    } else if (user.config.confirmed) {
      accountStatus = AccountStatus.CONFIRMED
    } else {
      accountStatus = AccountStatus.CREATED
    }
  }

  return accountStatus
}
