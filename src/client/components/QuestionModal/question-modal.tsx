import { useCallback, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Modal, TransitionablePortal } from 'semantic-ui-react'

import { Question, QuestionContextModals } from 'client/components'
import { useGetQuestion, useGetTopQuestions } from 'client/api'
import { displaySnackBar } from 'client/services'
import { useModalDialogContext } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import styles from './question-modal.module.scss'

type Props = {
  questionsData?: TQuestionsData
  questionId: string
  setQuestionId?: (questionId: string) => void
}

const QuestionModal = ({ questionsData, questionId, setQuestionId }: Props) => {
  const { pathname } = useLocation()

  const {
    showQuestionModal,
    showDeleteQuestionModal,
    showNoAccessModal,
    showReportQuestionModal,
    showTerminateQuestionModal,
    toggleQuestionModal,
  } = useModalDialogContext()

  const {
    data: questionData,
    refetch: fetchQuestion,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({ questionId })

  const { refetch: fetchTopQuestions } = useGetTopQuestions({ showQuestionModal })

  const handleClose = useCallback(() => {
    toggleQuestionModal(false)
  }, [toggleQuestionModal])

  useEffect(() => {
    const fetchAsync = async () => {
      if (questionId) {
        if (isLoadingQuestion) {
          await new Promise(resolve => setTimeout(resolve, 250))
        }
        fetchQuestion().then(res => {
          if (res.isError && res.error?.msg) {
            handleClose()
            displaySnackBar(res.error.msg)
            if (pathname === '/home') {
              fetchTopQuestions()
            }
          } else {
            document.getElementById('question-modal')?.scrollTo(0, 0)
          }
        })
      }
    }
    fetchAsync()
  }, [
    isLoadingQuestion,
    questionId,
    fetchQuestion,
    fetchTopQuestions,
    pathname,
    toggleQuestionModal,
    handleClose,
  ])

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
              question={questionData?.data[0]}
              questionsData={questionsData}
              setQuestionId={setQuestionId}
              isLoadingQuestion={isLoadingQuestion}
              isFetchingQuestion={isFetchingQuestion}
            />
          </Modal.Content>
        </Modal>
      </TransitionablePortal>
      <QuestionContextModals questionId={questionId} />
    </>
  )
}

export default QuestionModal
