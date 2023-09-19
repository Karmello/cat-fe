import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Modal, TransitionablePortal } from 'client/semantic-imports'

import { Question, QuestionContextModals } from 'client/components'
import { useModalDialogContext, usePage } from 'client/hooks'
import { QUESTION_MODAL_ENTER_MS } from 'client/utils'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import styles from './question-modal.module.scss'

type Props = {
  questionsData?: TQuestionsData
  questionId: string
}

const QuestionModal = ({ questionsData, questionId }: Props) => {
  const [duration, setDuration] = useState<number>(QUESTION_MODAL_ENTER_MS)

  const { pathname } = useLocation()
  const { navigateTo } = usePage()
  const { showQuestionModal } = useModalDialogContext()

  const handleClose = () => {
    navigateTo({ path: pathname, preventScroll: true })
  }

  const onAnimationStart = () => {
    setTimeout(() => {
      setDuration(0)
    }, QUESTION_MODAL_ENTER_MS)
  }

  if (!questionId) {
    return null
  }

  return (
    <>
      <TransitionablePortal
        open
        transition={{ animation: 'slide right', duration }}
        onStart={onAnimationStart}
      >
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
      </TransitionablePortal>
      <QuestionContextModals questionId={questionId} />
    </>
  )
}

export default QuestionModal
