import { IUser, AccountStatus } from 'atw-shared/utils'
import { getStore } from 'client/store'

export default () => {
  const getUserAvatarUrl = (userId: string) => {
    const store = getStore()

    if (userId && store) {
      const state = store.getState()
      return `${state.environment.AWS_BUCKET_URL}/${userId}/avatar.png`
    }

    return ''
  }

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
    getUserAvatarUrl,
    getAccountStatus,
  }
}
