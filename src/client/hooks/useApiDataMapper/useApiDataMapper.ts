import keys from 'lodash/keys'
import { Error } from 'mongoose'

import { IUser, AccountStatus } from 'atw-shared/utils'

export default () => {
  const getAccountStatus = (user: IUser): AccountStatus => {
    let accountStatus = AccountStatus.UNKNOWN

    if (user) {
      accountStatus = AccountStatus.CREATED
      if (user.config.confirmed) {
        accountStatus = AccountStatus.CONFIRMED
        if (user.config.payment) {
          accountStatus = AccountStatus.PAID
          if (user.config.payment.type === AccountStatus.FREE) {
            accountStatus = AccountStatus.FREE
          }
        }
      }
    }

    return accountStatus
  }

  const parseApiErrors = (errors: {
    [field: string]: Error.ValidatorError
  }): Record<string, string> => {
    const parsed = {}
    keys(errors).forEach(
      key =>
        (parsed[String(key)] = errors[key].properties?.message || errors[key].message)
    )
    return parsed
  }

  return {
    getAccountStatus,
    parseApiErrors,
  }
}
