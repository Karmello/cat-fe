import { AccountStatus, IUser, Filter, X_AUTH_TOKEN } from 'atw-shared/utils'
import { PageKey } from 'client/utils'
import { getStore } from 'client/store'
import { useApiDataMapper, useLocalStorage } from 'client/hooks'

import {
  setUser,
  setNewQuestion,
  setAccountStatus,
  setPageState,
} from 'client/store/actions'

const useStoreData = () => {
  const isAccountConfirmed = () => {
    const {
      app: { accountStatus },
    } = getStore().getState()

    const allowed = [AccountStatus.CONFIRMED, AccountStatus.FREE, AccountStatus.PAID]
    return allowed.includes(accountStatus)
  }

  const isAccountFull = () => {
    const {
      app: { accountStatus },
    } = getStore().getState()

    const allowed = [AccountStatus.FREE, AccountStatus.PAID]
    return allowed.includes(accountStatus)
  }

  const isLoggedIn = (): boolean => {
    const {
      api: { user },
    } = getStore().getState()
    return Boolean(user)
  }

  const setLoggedIn = (user: IUser) => {
    const { dispatch } = getStore()
    const { getAccountStatus } = useApiDataMapper()
    dispatch(setUser(user))
    dispatch(setAccountStatus(getAccountStatus(user)))

    if (user.config.confirmed) {
      dispatch(setPageState(PageKey.BrowseQuestionsPage, { tab: Filter.NotAnswered }))
    }
  }

  const setLoggedOut = () => {
    const { removeItem } = useLocalStorage()
    const { dispatch } = getStore()
    removeItem(X_AUTH_TOKEN)
    dispatch(setUser(null))
    dispatch(setNewQuestion(null))
    dispatch(
      setPageState(PageKey.BrowseQuestionsPage, {
        tab: Filter.All,
        user: null,
        search: '',
        pageNo: 1,
      })
    )
    dispatch(setPageState(PageKey.SettingsPage, { tabNo: 1 }))
    dispatch(setAccountStatus(AccountStatus.UNKNOWN))
  }

  return {
    isAccountConfirmed,
    isAccountFull,
    isLoggedIn,
    setLoggedIn,
    setLoggedOut,
  }
}

export default useStoreData
