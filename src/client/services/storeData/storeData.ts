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

export const isAccountConfirmed = (accountStatus: AccountStatus) => {
  const allowed = [AccountStatus.CONFIRMED, AccountStatus.FREE, AccountStatus.PAID]
  return allowed.includes(accountStatus)
}

export const isAccountFull = (accountStatus: AccountStatus) => {
  const allowed = [AccountStatus.FREE, AccountStatus.PAID]
  return allowed.includes(accountStatus)
}

export const isLoggedIn = (user: IUser): boolean => {
  return Boolean(user)
}

export const setLoggedIn = (
  dispatch: Dispatch,
  user: IUser,
  accountStatus: AccountStatus
) => {
  dispatch(setUser(user))
  dispatch(setAccountStatus(accountStatus))

  if (user.config.confirmed) {
    dispatch(setPageState(PageKey.BrowseQuestionsPage, { tab: Filter.NotAnswered }))
  }
}

export const setLoggedOut = (dispatch: Dispatch) => {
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

export const closeAllModals = (dispatch: Dispatch) => {
  dispatch(toggleModal(ModalName.DeleteAccountModal, false))
  dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
  dispatch(toggleModal(ModalName.NoAccessModal, false))
  dispatch(toggleModal(ModalName.QuestionModal, false))
  dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  dispatch(toggleModal(ModalName.TerminateQuestionModal, false))
}
