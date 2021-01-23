import React, { useState } from 'react'
import { Dispatch } from 'redux'

import { IQuestion, ReportReason } from 'shared/utils/index'
import { PageKey, ModalName, AppSnackBarType, TRemoteData, TModal } from 'utils/index'
import { DeleteQuestionModal, ReportQuestionModal } from 'client/components/index'
import { toggleSnackBar, toggleModal } from 'client/store/actions/index'
import { copyToClipboard, getPageByKey } from 'client/helpers/index'
import dict from 'dictionary/index'

import {
  deleteQuestionRequest,
  watchQuestionRequest,
  reportQuestionRequest,
} from 'client/http/index'

import View from './View'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  modal: TModal
  currentPageKey: PageKey
  inputData: IQuestion
  no?: number
  onNavPrevClick?: () => void
  onNavNextClick?: () => void
  closeAppModal?: () => void
}

const QuestionHeader = (props: TProps) => {
  //
  const [makingRequest, setMakingRequest] = useState<boolean>(false)

  const onDelete = (id: string) => {
    setMakingRequest(true)
    deleteQuestionRequest(id).then(
      () => setMakingRequest(false),
      () => setMakingRequest(false)
    )
  }

  /* istanbul ignore next */
  const onReport = (_id: string, reason: ReportReason) => {
    setMakingRequest(true)
    reportQuestionRequest(_id, reason).then(
      () => {
        setMakingRequest(false)
        props.dispatch(toggleModal(ModalName.ReportQuestionModal, false))
        props.dispatch(
          toggleSnackBar(
            AppSnackBarType.Success,
            dict.questionPage.header.dropdown.questionReportedMsg
          )
        )
      },
      () => {
        setMakingRequest(false)
        props.dispatch(toggleModal(ModalName.ReportQuestionModal, false))
        props.dispatch(
          toggleSnackBar(
            AppSnackBarType.Error,
            dict.questionPage.header.dropdown.questionAlreadyReportedMsg
          )
        )
      }
    )
  }
  /* istanbul ignore next */
  const onDropdownShareClick = (id: string) => {
    copyToClipboard(window.location.origin + getPageByKey(PageKey.QuestionPage).path + '?_id=' + id)
    props.dispatch(
      toggleSnackBar(AppSnackBarType.Success, dict.questionPage.header.dropdown.linkCopiedMsg)
    )
  }
  /* istanbul ignore next */
  const onDropdownDeleteClick = () =>
    props.dispatch(toggleModal(ModalName.DeleteQuestionModal, true))
  /* istanbul ignore next */
  const onDropdownReportClick = () =>
    props.dispatch(toggleModal(ModalName.ReportQuestionModal, true))

  /* istanbul ignore next */
  const onDropdownWatchClick = () => {
    setMakingRequest(true)
    watchQuestionRequest(props.inputData._id).then(() => {
      setMakingRequest(false)
    })
  }

  /* istanbul ignore next */
  const onModalCancelClick = () => {
    props.dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
    props.dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  }

  /* istanbul ignore next */
  const onModalClose = () => {
    props.dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
    props.dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  }

  const { remoteData, modal, inputData, currentPageKey } = props

  const { user, questions } = remoteData

  const showQuickNavigation = questions.count > 1 && currentPageKey === PageKey.BrowseQuestionsPage
  const deletable = user && user._id === inputData.userId
  const watchable = user && user._id !== inputData.userId
  const reportable = user && user._id !== inputData.userId && !inputData.reported

  return (
    <>
      <View
        showQuickNavigation={showQuickNavigation}
        makingRequest={makingRequest}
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

export default QuestionHeader
