import React, { useState } from 'react'
import { connect } from 'react-redux'
import { Dispatch } from 'redux'
import { act } from 'react-dom/test-utils'

import {
  PageKey,
  FormName,
  AppSnackBarType,
  TRemoteData,
  TBrowseQuestionsFormValues,
  TStore,
} from 'utils/index'

import { Filter, IQuestion } from 'shared/utils/index'
import { DeleteQuestionModal, ReportQuestionModal } from 'client/components/index'
import { deleteQuestionRequest, watchQuestionRequest } from 'client/http/index'
import { setCurrentQuestionId, toggleSnackBar } from 'client/store/actions/index'
import { copyToClipboard, getPageByKey } from 'client/helpers/index'

import dict from 'dictionary/index'
import View from './View'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  currentPageKey: PageKey
  browseQuestionsForm: TBrowseQuestionsFormValues
  inputData: IQuestion
  no?: number
  setRefreshListAfterClose?: (refresh: boolean) => void
  onNavPrevClick?: () => void
  onNavNextClick?: () => void
  closeAppModal?: () => void
}

const QuestionHeader = (props: TProps) => {
  //
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)
  const [showReportModal, setShowReportModal] = useState<boolean>(false)
  const [makingRequest, setMakingRequest] = useState<boolean>(false)

  const onDelete = (id: string) => {
    setMakingRequest(true)
    return deleteQuestionRequest(id).then(() => {
      act(() => setShowDeleteModal(false))
      setMakingRequest(false)
      props.dispatch(setCurrentQuestionId(null))
      const hiddenSearchQuestionsButton = document.getElementById('hiddenSearchQuestionsButton')
      if (hiddenSearchQuestionsButton) hiddenSearchQuestionsButton.click()
    })
  }

  /* istanbul ignore next */
  const onReport = () => null
  /* istanbul ignore next */
  const onDropdownShareClick = (id: string) => {
    copyToClipboard(window.location.origin + getPageByKey(PageKey.QuestionPage).path + '?_id=' + id)
    props.dispatch(
      toggleSnackBar(AppSnackBarType.Success, dict.questionPage.header.dropdown.linkCopiedMsg)
    )
  }
  /* istanbul ignore next */
  const onDropdownDeleteClick = () => setShowDeleteModal(true)
  /* istanbul ignore next */
  const onDropdownReportClick = () => setShowReportModal(true)

  /* istanbul ignore next */
  const onDropdownWatchClick = () => {
    const { currentPageKey, browseQuestionsForm, setRefreshListAfterClose, inputData } = props
    watchQuestionRequest(inputData._id).then(() => {
      if (
        setRefreshListAfterClose &&
        currentPageKey === PageKey.BrowseQuestionsPage &&
        browseQuestionsForm.filter === Filter.Watched
      ) {
        setRefreshListAfterClose(true)
      }
    })
  }

  /* istanbul ignore next */
  const onModalCancelClick = () => {
    setShowDeleteModal(false)
    setShowReportModal(false)
  }

  /* istanbul ignore next */
  const onModalClose = () => {
    setShowDeleteModal(false)
    setShowReportModal(false)
  }

  const { remoteData, inputData, currentPageKey } = props

  const { user, questions } = remoteData

  const showQuickNavigation = questions.count > 1 && currentPageKey === PageKey.BrowseQuestionsPage
  const deletable = user && user._id === inputData.userId
  const watchable = user && user._id !== inputData.userId
  const reportable = user && user._id !== inputData.userId

  return (
    <>
      <View
        no={props.no}
        inputData={props.inputData}
        showQuickNavigation={showQuickNavigation}
        makingRequest={makingRequest}
        deletable={deletable}
        watchable={watchable}
        reportable={reportable}
        onDropdownShareClick={onDropdownShareClick}
        onDropdownDeleteClick={onDropdownDeleteClick}
        onDropdownReportClick={onDropdownReportClick}
        onDropdownWatchClick={onDropdownWatchClick}
        onNavPrevClick={props.onNavPrevClick}
        onNavNextClick={props.onNavNextClick}
        closeAppModal={props.closeAppModal}
      />
      <DeleteQuestionModal
        show={showDeleteModal}
        makingRequest={makingRequest}
        onModalClose={onModalClose}
        onModalCancelClick={onModalCancelClick}
        onConfirmClick={() => onDelete(inputData._id)}
      />
      <ReportQuestionModal
        show={showReportModal}
        makingRequest={makingRequest}
        onModalClose={onModalClose}
        onModalCancelClick={onModalCancelClick}
        onConfirmClick={onReport}
      />
    </>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
  currentPageKey: store.app.currentPageKey,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(QuestionHeader)
