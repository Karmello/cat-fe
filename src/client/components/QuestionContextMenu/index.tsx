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
  const { isDeletable, isReportable, isLoading } = context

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

const WithContext = () => (
  <Provider>
    <QuestionContextMenu />
  </Provider>
)

export default WithContext
