import { Dispatch } from 'redux'

import { AccountStatus } from 'atw-shared/utils'
import { ModalName } from 'client/utils'

import { toggleModal } from 'client/store/actions'

export const isAccountConfirmed = (accountStatus: AccountStatus) => {
  const allowed = [AccountStatus.CONFIRMED, AccountStatus.FREE, AccountStatus.PAID]
  return allowed.includes(accountStatus)
}

export const isAccountFull = (accountStatus: AccountStatus) => {
  const allowed = [AccountStatus.FREE, AccountStatus.PAID]
  return allowed.includes(accountStatus)
}

export const closeAllModals = (dispatch: Dispatch) => {
  dispatch(toggleModal(ModalName.DeleteAccountModal, false))
  dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
  dispatch(toggleModal(ModalName.NoAccessModal, false))
  dispatch(toggleModal(ModalName.QuestionModal, false))
  dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  dispatch(toggleModal(ModalName.TerminateQuestionModal, false))
}
