import { lazy } from 'react'
import { useLocation } from 'react-router-dom'
import { Modal, TransitionablePortal } from 'semantic-ui-react'

import { QuestionContextModals } from 'client/components'
import { useModalDialogContext, usePage } from 'client/hooks'
import { QUESTION_MODAL_ENTER_MS } from 'client/utils'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import styles from './question-modal.module.scss'

const Question = lazy(() => import('../Question/question'))

type Props = {
  questionsData?: TQuestionsData
  questionId: string
}

const QuestionModal = ({ questionsData, questionId }: Props) => {
  const { pathname } = useLocation()
  const { navigateTo } = usePage()

  const {
    showQuestionModal,
    showDeleteQuestionModal,
    showNoAccessModal,
    showReportQuestionModal,
    showTerminateQuestionModal,
  } = useModalDialogContext()

  const handleClose = () => {
    navigateTo({ path: pathname, preventScroll: true })
  }

  if (!questionId) {
    return null
  }

  const open =
    showQuestionModal &&
    !showDeleteQuestionModal &&
    !showTerminateQuestionModal &&
    !showReportQuestionModal &&
    !showNoAccessModal

  return (
    <>
      <TransitionablePortal
        open={showQuestionModal}
        transition={{ animation: 'slide right', duration: QUESTION_MODAL_ENTER_MS }}
      >
        <Modal
          className={styles.container}
          id="question-modal"
          open={open}
          centered
          size="large"
          onClose={handleClose}
        >
          <Modal.Content className={styles.content}>
            <Question questionId={questionId} questionsData={questionsData} />
          </Modal.Content>
        </Modal>
      </TransitionablePortal>
      <QuestionContextModals questionId={questionId} />
    </>
  )
}

export default QuestionModal
