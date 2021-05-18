import React from 'react'
import { connect, useDispatch } from 'react-redux'

import { IUser, IQuestion, ReportReason } from 'shared/utils/index'
import { PageKey, ModalName, AppSnackBarType, TStore } from 'utils/index'
import { DeleteQuestionModal, ReportQuestionModal } from 'client/components/index'
import { copyToClipboard, getPageByKey } from 'client/helpers/index'
import { toggleSnackBar, toggleModal } from 'client/store/actions/index'
import dict from 'dictionary/index'

import {
  deleteQuestionRequest,
  reportQuestionRequest,
  createFollowRequest,
  deleteFollowRequest,
} from 'client/http/index'

import QuestionOptionsView from './QuestionOptionsView'

type TProps = {
  user: IUser
  inputData: IQuestion
  showColumnChart: boolean
  makingRequest: boolean
  setMakingRequest: (isMaking: boolean) => void
  onToggleStatsClick: () => void
}

const QuestionOptions = ({
  user,
  inputData,
  showColumnChart,
  makingRequest,
  setMakingRequest,
  onToggleStatsClick,
}: TProps) => {
  //
  const dispatch = useDispatch()

  let deletable = false
  let watchable = false
  let reportable = false

  if (user) {
    deletable = user._id === inputData.creatorId
    watchable = user._id !== inputData.creatorId
    // TODO reportable = user._id !== inputData.creatorId && !inputData.reported
  }

  const onDropdownShareClick = (id: string) => {
    copyToClipboard(window.location.origin + getPageByKey(PageKey.QuestionPage).path + '?_id=' + id)
    dispatch(
      toggleSnackBar(AppSnackBarType.Success, dict.questionPage.header.dropdown.linkCopiedMsg)
    )
  }
  const onDropdownDeleteClick = () => dispatch(toggleModal(ModalName.DeleteQuestionModal, true))

  const onDropdownReportClick = () => dispatch(toggleModal(ModalName.ReportQuestionModal, true))

  const onDropdownWatchClick = () => {
    setMakingRequest(true)
    if (!inputData.meta.isFollowedByAuthUser) {
      createFollowRequest(inputData).then(() => setMakingRequest(false))
    } else {
      deleteFollowRequest(inputData).then(() => setMakingRequest(false))
    }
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
      <QuestionOptionsView
        makingRequest={makingRequest}
        showColumnChart={showColumnChart}
        deletable={deletable}
        watchable={watchable}
        reportable={reportable}
        onDropdownShareClick={onDropdownShareClick}
        onDropdownDeleteClick={onDropdownDeleteClick}
        onDropdownReportClick={onDropdownReportClick}
        onDropdownWatchClick={onDropdownWatchClick}
        onToggleStatsClick={onToggleStatsClick}
        inputData={inputData}
      />
      <DeleteQuestionModal
        makingRequest={makingRequest}
        onModalClose={onModalClose}
        onModalCancelClick={onModalCancelClick}
        onConfirmClick={() => onDelete(inputData._id)}
      />
      <ReportQuestionModal
        makingRequest={makingRequest}
        onModalClose={onModalClose}
        onModalCancelClick={onModalCancelClick}
        onConfirmClick={({ reason }) => onReport(inputData._id, reason)}
      />
    </>
  )
}

export default connect((store: TStore) => ({
  user: store.remoteData.user,
}))(QuestionOptions)
