import { Dispatch } from 'redux'

import { AccountStatus, IUser, Filter } from 'atw-shared/utils'
import { ModalName, PageKey } from 'client/utils'

import {
  setUser,
  setNewQuestion,
  setAccountStatus,
  setPageState,
  toggleModal,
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
        categories: [],
        search: '',
        pageNo: 1,
      })
    )
    dispatch(setPageState(PageKey.SettingsPage, { tabNo: 1 }))
    dispatch(setAccountStatus(AccountStatus.UNKNOWN))
    closeAllModals(dispatch)
  }

  const closeAllModals = (dispatch: Dispatch) => {
    dispatch(toggleModal(ModalName.DeleteAccountModal, false))
    dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
    dispatch(toggleModal(ModalName.NoAccessModal, false))
    dispatch(toggleModal(ModalName.QuestionModal, false))
    dispatch(toggleModal(ModalName.ReportQuestionModal, false))
    dispatch(toggleModal(ModalName.TerminateQuestionModal, false))
  }

  return {
    isAccountConfirmed,
    isAccountFull,
    isLoggedIn,
    setLoggedIn,
    setLoggedOut,
    closeAllModals,
  }
}

export default useStoreData
