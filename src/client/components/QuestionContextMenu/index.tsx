import React from 'react'
import { useDispatch } from 'react-redux'

import { IQuestion, ReportReason, AccountStatus } from 'shared/utils/index'
import { PageKey, ModalName, AppSnackBarType, APP_ICONS } from 'utils/index'
import { copyToClipboard, getPageByKey } from 'client/helpers/index'
import { toggleSnackBar, toggleModal } from 'client/store/actions/index'
import { useStoreData } from 'client/hooks'
import dict from 'dictionary/index'

import {
  deleteQuestionRequest,
  createFollowRequest,
  deleteFollowRequest,
  createQuestionReportRequest,
} from 'client/http/index'

import DeleteQuestionModal from './delete-question-modal'
import ReportQuestionModal from './report-question-modal'
import ContextMenu from './context-menu'

type TProps = {
  inputData: IQuestion
  makingRequest: boolean
  reanswerMode: boolean
  setMakingRequest: (isMaking: boolean) => void
  setReanswerMode: (modeOn: boolean) => void
  onRefreshClick?: () => void
  onModalClose?: () => void
}

const QuestionContextMenu = ({
  inputData,
  makingRequest,
  reanswerMode,
  setMakingRequest,
  setReanswerMode,
  onRefreshClick,
  onModalClose,
}: TProps) => {
  //
  const dispatch = useDispatch()

  const {
    app: { currentAccountStatus, currentPageKey },
    remoteData: { user },
  } = useStoreData()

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
        dispatch(toggleSnackBar(AppSnackBarType.Success, dict.questionPage.header.dropdown.questionReportedMsg))
      },
      () => {
        setMakingRequest(false)
        dispatch(toggleModal(ModalName.ReportQuestionModal, false))
        dispatch(toggleSnackBar(AppSnackBarType.Error, dict.questionPage.header.dropdown.questionAlreadyReportedMsg))
      }
    )
  }

  const onModalCancelClick = () => {
    dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
    dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  }

  const menuItems = [
    {
      label: dict.modals.question.header.dropdown.items.refresh,
      icon: APP_ICONS.refresh,
      onClick: onRefreshClick,
      hide: !reanswerable || reanswerMode,
    },
    {
      label: dict.modals.question.header.dropdown.items.reanswer,
      icon: APP_ICONS.reanswer,
      onClick: onDropdownReanswerClick,
      hide: !reanswerable || reanswerMode,
    },
    {
      label: inputData.isFollowedByRequestor
        ? dict.modals.question.header.dropdown.items.unfollow
        : dict.modals.question.header.dropdown.items.follow,
      icon: inputData.isFollowedByRequestor ? APP_ICONS.unfollow : APP_ICONS.followed,
      onClick: onDropdownFollowClick,
      hide: !followable,
    },
    {
      label: dict.modals.question.header.dropdown.items.delete,
      icon: APP_ICONS.delete,
      onClick: onDropdownDeleteClick,
      hide: !deletable,
    },
    {
      label: dict.modals.question.header.dropdown.items.share,
      icon: APP_ICONS.share,
      onClick: () => onDropdownShareClick(inputData._id.toString()),
    },
    {
      label: dict.modals.question.header.dropdown.items.report,
      icon: APP_ICONS.ban,
      onClick: onDropdownReportClick,
      hide: !reportable,
    },
  ]

  if (currentPageKey !== PageKey.QuestionPage) {
    menuItems.push({
      label: dict.modals.question.header.dropdown.items.close,
      icon: APP_ICONS.close,
      onClick: onModalClose,
    })
  }

  return (
    <>
      <div style={{ display: 'flex', height: '38px', justifyContent: 'flex-end' }}>
        <ContextMenu
          label={dict.modals.question.header.dropdown.label}
          isLoading={makingRequest}
          isDisabled={makingRequest}
          items={menuItems}
        />
      </div>
      {deletable && (
        <DeleteQuestionModal
          makingRequest={makingRequest}
          onModalClose={onModalClose}
          onModalCancelClick={onModalCancelClick}
          onConfirmClick={() => onDelete(inputData._id.toString())}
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

export default QuestionContextMenu
