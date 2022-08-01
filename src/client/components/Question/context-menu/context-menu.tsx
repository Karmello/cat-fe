import { ContextMenu as ReusableContextMenu } from 'client/components'
import { useCurrentQuestionContext } from 'client/hooks'
import dict from 'client/dictionary'

import DeleteQuestionModal from './delete-question-modal'
import ReportQuestionModal from './report-question-modal'

const ContextMenu = () => {
  const { isDeletable, isReportable, isLoading, menuItems } = useCurrentQuestionContext()

  return (
    <>
      <div style={{ display: 'flex', height: '38px', justifyContent: 'flex-end' }}>
        <ReusableContextMenu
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

export default ContextMenu
