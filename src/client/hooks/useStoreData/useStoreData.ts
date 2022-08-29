import { useSelector } from 'react-redux'

import { AccountStatus } from 'atw-shared/utils'
import { State } from 'client/utils'
import { getStore } from 'client/store'

const useStoreData = () => useSelector((state: State) => state)

export const canUserFetchQuestionDetails = () => {
  const {
    app: { currentAccountStatus },
  } = getStore().getState()

  const allowed = [AccountStatus.CONFIRMED, AccountStatus.FREE, AccountStatus.PAID]
  return allowed.includes(currentAccountStatus)
}

export const canUserCreateAnswer = () => {
  const {
    app: { currentAccountStatus },
  } = getStore().getState()

  const allowed = [AccountStatus.CONFIRMED, AccountStatus.FREE, AccountStatus.PAID]
  return allowed.includes(currentAccountStatus)
}

export const canUserCreateQuestion = () => {
  const {
    app: { currentAccountStatus },
  } = getStore().getState()

  const allowed = [AccountStatus.FREE, AccountStatus.PAID]
  return allowed.includes(currentAccountStatus)
}

export default useStoreData
