import { Dispatch } from 'redux'

import { AccountStatus, IUser, Filter } from 'atw-shared/utils'
import { PageKey } from 'client/utils'

import {
  setUser,
  setNewQuestion,
  setAccountStatus,
  setPageState,
} from 'client/store/actions'

const useStoreData = () => {
  const isAccountConfirmed = (accountStatus: AccountStatus) => {
    const allowed = [AccountStatus.CONFIRMED, AccountStatus.FREE, AccountStatus.PAID]
    return allowed.includes(accountStatus)
  }

  const isAccountFull = (accountStatus: AccountStatus) => {
    const allowed = [AccountStatus.FREE, AccountStatus.PAID]
    return allowed.includes(accountStatus)
  }

  const isLoggedIn = (user: IUser): boolean => {
    return Boolean(user)
  }

  const setLoggedIn = (dispatch: Dispatch, user: IUser, accountStatus: AccountStatus) => {
    dispatch(setUser(user))
    dispatch(setAccountStatus(accountStatus))

    if (user.config.confirmed) {
      dispatch(setPageState(PageKey.BrowseQuestionsPage, { tab: Filter.NotAnswered }))
    }
  }

  const setLoggedOut = (dispatch: Dispatch) => {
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
