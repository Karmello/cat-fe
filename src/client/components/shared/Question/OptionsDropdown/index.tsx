import React from 'react'
import { Dispatch } from 'redux'

import { IQuestion, ReportReason } from 'shared/utils/index'
import { TRemoteData, TModal, PageKey, ModalName, AppSnackBarType } from 'utils/index'
import { DeleteQuestionModal, ReportQuestionModal } from 'client/components/index'
import { copyToClipboard, getPageByKey } from 'client/helpers/index'
import { toggleSnackBar, toggleModal } from 'client/store/actions/index'
import dict from 'dictionary/index'

import {
  watchQuestionRequest,
  deleteQuestionRequest,
  reportQuestionRequest,
} from 'client/http/index'

import View from './View'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  inputData: IQuestion
  no?: number
  modal: TModal
  makingRequest: boolean
  setMakingRequest: (makingRequest: boolean) => void
  closeModal?: () => void
}

export default (props: TProps) => {
  //
  const {
    dispatch,
    inputData,
    remoteData: { user },
    modal,
    makingRequest,
    setMakingRequest,
  } = props

  const deletable = user && user._id === inputData.userId
  const watchable = user && user._id !== inputData.userId
  const reportable = user && user._id !== inputData.userId && !inputData.reported

  const onDropdownShareClick = (id: string) => {
    copyToClipboard(window.location.origin + getPageByKey(PageKey.QuestionPage).path + '?_id=' + id)
    dispatch(
      toggleSnackBar(AppSnackBarType.Success, dict.questionPage.header.dropdown.linkCopiedMsg)
    )
  }
  const onDropdownDeleteClick = () => dispatch(toggleModal(ModalName.DeleteQuestionModal, true))

  const onDropdownReportClick = () =>
    props.dispatch(toggleModal(ModalName.ReportQuestionModal, true))

  const onDropdownWatchClick = () => {
    setMakingRequest(true)
    watchQuestionRequest(props.inputData._id).then(() => {
      setMakingRequest(false)
    })
  }

  const onDelete = (id: string) => {
    setMakingRequest(true)
    deleteQuestionRequest(id).then(
      () => setMakingRequest(false),
      () => setMakingRequest(false)
    )
  }

  const onReport = (_id: string, reason: ReportReason) => {
    setMakingRequest(true)
    reportQuestionRequest(_id, reason).then(
      () => {
        setMakingRequest(false)
        dispatch(toggleModal(ModalName.ReportQuestionModal, false))
        dispatch(
          toggleSnackBar(
            AppSnackBarType.Success,
            dict.questionPage.header.dropdown.questionReportedMsg
          )
        )
      },
      () => {
        setMakingRequest(false)
        dispatch(toggleModal(ModalName.ReportQuestionModal, false))
        dispatch(
          toggleSnackBar(
            AppSnackBarType.Error,
            dict.questionPage.header.dropdown.questionAlreadyReportedMsg
          )
        )
      }
    )
  }

  const onModalCancelClick = () => {
    dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
    dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  }

  const onModalClose = () => {
    dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
    dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  }

  return (
    <>
      <View
        deletable={deletable}
        watchable={watchable}
        reportable={reportable}
        onDropdownShareClick={onDropdownShareClick}
        onDropdownDeleteClick={onDropdownDeleteClick}
        onDropdownReportClick={onDropdownReportClick}
        onDropdownWatchClick={onDropdownWatchClick}
        {...props}
      />
      <DeleteQuestionModal
        show={modal[ModalName.DeleteQuestionModal].open}
        makingRequest={makingRequest}
        onModalClose={onModalClose}
        onModalCancelClick={onModalCancelClick}
        onConfirmClick={() => onDelete(inputData._id)}
      />
      <ReportQuestionModal
        show={modal[ModalName.ReportQuestionModal].open}
        makingRequest={makingRequest}
        onModalClose={onModalClose}
        onModalCancelClick={onModalCancelClick}
        onConfirmClick={({ reason }) => onReport(inputData._id, reason)}
      />
    </>
  )
}
