import { Modal, TransitionablePortal } from 'semantic-ui-react'

import { Question, QuestionContextModals } from 'client/components'
import { useModalDialogContext } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import styles from './question-modal.module.scss'

type Props = {
  questionsData?: TQuestionsData
  questionId: string
  setQuestionId?: (questionId: string) => void
}

const QuestionModal = ({ questionsData, questionId, setQuestionId }: Props) => {
  const {
    showQuestionModal,
    showDeleteQuestionModal,
    showNoAccessModal,
    showReportQuestionModal,
    showTerminateQuestionModal,
    toggleQuestionModal,
  } = useModalDialogContext()

  const handleClose = () => {
    toggleQuestionModal(false)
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
        transition={{ animation: 'fade right', duration: 250 }}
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
            <Question
              questionId={questionId}
              questionsData={questionsData}
              setQuestionId={setQuestionId}
            />
          </Modal.Content>
        </Modal>
      </TransitionablePortal>
      <QuestionContextModals questionId={questionId} />
    </>
  )
}

export default QuestionModal
