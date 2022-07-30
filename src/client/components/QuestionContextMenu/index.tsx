import React from 'react'

import dict from 'dictionary/index'

import DeleteQuestionModal from './delete-question-modal'
import ReportQuestionModal from './report-question-modal'
import ContextMenu from './context-menu'

import { Provider, useContext } from './context'
import getMenuItems from './menu-items'

const QuestionContextMenu = () => {
  //
  const context = useContext()
  const menuItems = getMenuItems(context)
  const { isDeletable, isReportable } = context

  // const onDelete = (id: string) => {
  //   setMakingRequest(true)
  //   deleteQuestionRequest(id).then(
  //     () => setMakingRequest(false),
  //     () => setMakingRequest(false)
  //   )
  // }

  // const onReport = (question: IQuestion, reason: ReportReason) => {
  //   setMakingRequest(true)
  //   createQuestionReportRequest(question, reason).then(
  //     () => {
  //       setMakingRequest(false)
  //       dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  //       dispatch(toggleSnackBar(AppSnackBarType.Success, dict.questionPage.header.dropdown.questionReportedMsg))
  //     },
  //     () => {
  //       setMakingRequest(false)
  //       dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  //       dispatch(toggleSnackBar(AppSnackBarType.Error, dict.questionPage.header.dropdown.questionAlreadyReportedMsg))
  //     }
  //   )
  // }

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
      {isDeletable && (
        <DeleteQuestionModal
          makingRequest={makingRequest}
          onModalClose={onModalClose}
          onModalCancelClick={onModalCancelClick}
          onConfirmClick={() => onDelete(inputData._id.toString())}
        />
      )}
      {isReportable && (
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

const WithContext = () => (
  <Provider>
    <QuestionContextMenu />
  </Provider>
)

export default WithContext
