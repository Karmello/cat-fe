import React from 'react'
import { connect, useDispatch } from 'react-redux'

import { IUser, IQuestion, ReportReason } from 'shared/utils/index'
import { PageKey, ModalName, AppSnackBarType, TStore, AccountStatus } from 'utils/index'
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
  currentAccountStatus: AccountStatus
  currentPageKey: PageKey
  user: IUser
  inputData: IQuestion
  showColumnChart: boolean
  makingRequest: boolean
  reanswerMode: boolean
  setMakingRequest: (isMaking: boolean) => void
  setReanswerMode: (modeOn: boolean) => void
  onToggleStatsClick: () => void
  onModalClose?: () => void
}

const QuestionOptions = ({
  currentAccountStatus,
  currentPageKey,
  user,
  inputData,
  makingRequest,
  reanswerMode,
  setMakingRequest,
  setReanswerMode,
  onToggleStatsClick,
  onModalClose,
}: TProps) => {
  //
  const dispatch = useDispatch()

  let deletable = false
  let followable = false
  let reportable = false
  let reanswerable = false

  if (user) {
    if (currentAccountStatus === AccountStatus.PAID) {
      deletable = user._id === inputData.creatorId && currentPageKey !== PageKey.HomePage
      followable = user._id !== inputData.creatorId
      reportable = user._id !== inputData.creatorId
    }
    reanswerable = Boolean(inputData.voting)
  }

  const onDropdownShareClick = (id: string) => {
    const href = window.location.origin + getPageByKey(PageKey.QuestionPage).path + '?_id=' + id
    copyToClipboard(href)
    dispatch(
      toggleSnackBar(AppSnackBarType.Success, dict.questionPage.header.dropdown.linkCopiedMsg, {
        text: dict.questionPage.header.dropdown.open,
        href,
      })
    )
  }
  const onDropdownDeleteClick = () => dispatch(toggleModal(ModalName.DeleteQuestionModal, true))

  const onDropdownReportClick = () => dispatch(toggleModal(ModalName.ReportQuestionModal, true))

  const onDropdownFollowClick = () => {
    setMakingRequest(true)
    if (!inputData.isFollowedByRequestor) {
      createFollowRequest(inputData).then(() => setMakingRequest(false))
    } else {
      deleteFollowRequest(inputData).then(() => setMakingRequest(false))
    }
  }

  const onDropdownReanswerClick = () => {
    setReanswerMode(!reanswerMode)
  }

  const onDelete = (id: string) => {
    setMakingRequest(true)
    deleteQuestionRequest(id).then(
      () => setMakingRequest(false),
      () => setMakingRequest(false)
    )
  }

  const onReport = (question: IQuestion, reason: ReportReason) => {
    setMakingRequest(true)
    createQuestionReportRequest(question, reason).then(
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

  return (
    <>
      <QuestionOptionsView
        makingRequest={makingRequest}
        deletable={deletable}
        followable={followable}
        reportable={reportable}
        reanswerable={reanswerable}
        reanswerMode={reanswerMode}
        onDropdownShareClick={onDropdownShareClick}
        onDropdownDeleteClick={onDropdownDeleteClick}
        onDropdownReportClick={onDropdownReportClick}
        onDropdownFollowClick={onDropdownFollowClick}
        onDropdownReanswerClick={onDropdownReanswerClick}
        onDropdownCloseClick={onModalClose}
        onToggleStatsClick={onToggleStatsClick}
        inputData={inputData}
        currentPageKey={currentPageKey}
      />
      {deletable && (
        <DeleteQuestionModal
          makingRequest={makingRequest}
          onModalClose={onModalClose}
          onModalCancelClick={onModalCancelClick}
          onConfirmClick={() => onDelete(inputData._id)}
        />
      )}
      {reportable && (
        <ReportQuestionModal
          makingRequest={makingRequest}
          onModalClose={onModalClose}
          onModalCancelClick={onModalCancelClick}
          onConfirmClick={({ reason }) => onReport(inputData, reason)}
        />
      )}
    </>
  )
}

export default connect((store: TStore) => ({
  currentAccountStatus: store.app.currentAccountStatus,
  currentPageKey: store.app.currentPageKey,
  user: store.remoteData.user,
}))(QuestionOptions)
