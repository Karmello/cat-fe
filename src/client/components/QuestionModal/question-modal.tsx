import { useCallback, useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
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
  isFetching: boolean
}

const QuestionModal = ({
  questionsData,
  questionId,
  setQuestionId,
  isFetching,
}: Props) => {
  const queryClient = useQueryClient()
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
    if (questionId) {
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
  }, [
    questionId,
    fetchQuestion,
    fetchTopQuestions,
    pathname,
    toggleQuestionModal,
    handleClose,
  ])

  return useMemo(() => {
    if (!questionId) {
      return null
    }

    const isMakingRequest = isFetching || isLoadingQuestion || isFetchingQuestion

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
                isFetching={isMakingRequest}
              />
            </Modal.Content>
          </Modal>
        </TransitionablePortal>
        <QuestionContextModals questionId={questionId} />
      </>
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    questionData?.data,
    isFetchingQuestion,
    isLoadingQuestion,
    showQuestionModal,
    showReportQuestionModal,
    showTerminateQuestionModal,
    showDeleteQuestionModal,
    showNoAccessModal,
    queryClient,
  ])
}

export default QuestionModal
