import { useLocation } from 'react-router-dom'
import { Modal } from 'client/semantic-imports'

import { Question } from 'client/components'
import { useModalDialogContext, usePage } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import styles from './question-modal.module.scss'

type Props = {
  questionsData?: TQuestionsData
  questionId: string
}

const QuestionModal = ({ questionsData, questionId }: Props) => {
  const { pathname } = useLocation()
  const { navigateTo } = usePage()
  const { showQuestionModal } = useModalDialogContext()

  const handleClose = () => {
    navigateTo({ path: pathname, preventScroll: true })
  }

  if (!questionId) {
    return null
  }

  return (
    <Modal
      id="question-modal"
      className={styles.container}
      open={showQuestionModal}
      centered
      size="large"
      onClose={handleClose}
    >
      <Modal.Content className={styles.content}>
        <Question questionId={questionId} questionsData={questionsData} />
      </Modal.Content>
    </Modal>
  )
}

export default QuestionModal
