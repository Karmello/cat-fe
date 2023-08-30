import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Modal, TransitionablePortal } from 'semantic-ui-react'

import { Question, QuestionContextModals } from 'client/components'
import { useAppContext, useModalDialogContext, usePage } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import styles from './question-modal.module.scss'

type Props = {
  questionsData?: TQuestionsData
  questionId: string
}

const QuestionModal = ({ questionsData, questionId }: Props) => {
  const { pathname } = useLocation()
  const { navigateTo } = usePage()
  const { setListActiveQuestionId } = useAppContext()

  const {
    showQuestionModal,
    showDeleteQuestionModal,
    showNoAccessModal,
    showReportQuestionModal,
    showTerminateQuestionModal,
    closeAllModals,
  } = useModalDialogContext()

  const handleClose = () => {
    history.back()
    setListActiveQuestionId(null)
  }

  useEffect(() => {
    const callback = () => {
      setListActiveQuestionId(null)
    }
    if (questionId) {
      navigateTo({ path: pathname, query: { questionId }, preventScroll: true })
      window.addEventListener('popstate', callback)
    } else {
      closeAllModals()
      window.removeEventListener('popstate', callback)
    }
    return () => {
      window.removeEventListener('popstate', callback)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionId])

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
        transition={{ animation: 'slide right', duration: 150 }}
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
