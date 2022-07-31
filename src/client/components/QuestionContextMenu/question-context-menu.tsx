import React from 'react'

import { useCurrentQuestionContext } from 'client/hooks'
import dict from 'client/dictionary'

import DeleteQuestionModal from './delete-question-modal'
import ReportQuestionModal from './report-question-modal'
import ContextMenu from './context-menu'

const QuestionContextMenu = () => {
  //
  const { isDeletable, isReportable, isLoading, menuItems } = useCurrentQuestionContext()

  return (
    <>
      <div style={{ display: 'flex', height: '38px', justifyContent: 'flex-end' }}>
        <ContextMenu
          label={dict.modals.question.header.dropdown.label}
          isLoading={isLoading}
          isDisabled={isLoading}
          items={menuItems}
        />
      </div>
      {isDeletable && <DeleteQuestionModal />}
      {isReportable && <ReportQuestionModal />}
    </>
  )
}

export default QuestionContextMenu
