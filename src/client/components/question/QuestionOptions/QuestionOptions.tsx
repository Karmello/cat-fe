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
  createFollowRequest,
  deleteFollowRequest,
  createQuestionReportRequest,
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
  let followable = false
  let reportable = false

  if (user) {
    deletable = user._id === inputData.creatorId
    followable = user._id !== inputData.creatorId
    reportable = user._id !== inputData.creatorId
  }

  const onDropdownShareClick = (id: string) => {
    copyToClipboard(window.location.origin + getPageByKey(PageKey.QuestionPage).path + '?_id=' + id)
    dispatch(
      toggleSnackBar(AppSnackBarType.Success, dict.questionPage.header.dropdown.linkCopiedMsg)
    )
  }
  const onDropdownDeleteClick = () => dispatch(toggleModal(ModalName.DeleteQuestionModal, true))

  const onDropdownReportClick = () => dispatch(toggleModal(ModalName.ReportQuestionModal, true))

  const onDropdownFollowClick = () => {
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

  const onReport = (inputData: IQuestion, reason: ReportReason) => {
    setMakingRequest(true)
    createQuestionReportRequest(inputData, reason).then(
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
        followable={followable}
        reportable={reportable}
        onDropdownShareClick={onDropdownShareClick}
        onDropdownDeleteClick={onDropdownDeleteClick}
        onDropdownReportClick={onDropdownReportClick}
        onDropdownFollowClick={onDropdownFollowClick}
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
        onConfirmClick={({ reason }) => onReport(inputData, reason)}
      />
    </>
  )
}

export default connect((store: TStore) => ({
  user: store.remoteData.user,
}))(QuestionOptions)
