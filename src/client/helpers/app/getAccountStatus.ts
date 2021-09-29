import isEmpty from 'lodash/isEmpty'

import { IUser } from 'shared/utils/index'
import { AccountStatus } from 'utils/index'

export default (user: IUser) => {
  let accountStatus = AccountStatus.UNKNOWN

  if (user) {
    if (user.config.payment) {
      if (isEmpty(user.config.payment)) {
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
