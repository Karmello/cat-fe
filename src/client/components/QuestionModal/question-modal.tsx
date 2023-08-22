import { useCallback, useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { Modal, TransitionablePortal } from 'semantic-ui-react'

import { Question } from 'client/components'
import { useGetQuestion, useGetTopQuestions } from 'client/api'
import { displaySnackBar } from 'client/services'
import { useModalDialogContext, useQuestionContext } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import styles from './question-modal.module.scss'

type Props = {
  questionsData?: TQuestionsData
}

const QuestionModal = ({ questionsData }: Props) => {
  const queryClient = useQueryClient()
  const { pathname } = useLocation()

  const { setCurrentQuestion } = useQuestionContext()

  const {
    showQuestionModal,
    showDeleteQuestionModal,
    showNoAccessModal,
    showReportQuestionModal,
    showTerminateQuestionModal,
    activeQuestionId,
    toggleQuestionModal,
    setActiveQuestionId,
    setActiveQuestionNo,
  } = useModalDialogContext()

  const {
    data: questionData,
    refetch: fetchQuestion,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({ questionId: activeQuestionId })

  const { refetch: fetchTopQuestions } = useGetTopQuestions({ showQuestionModal })

  const handleClose = useCallback(() => {
    toggleQuestionModal(false)
    setActiveQuestionId(null)
    setActiveQuestionNo(undefined)
    setCurrentQuestion(null)
  }, [toggleQuestionModal, setActiveQuestionId, setActiveQuestionNo, setCurrentQuestion])

  useEffect(() => {
    if (activeQuestionId) {
      fetchQuestion().then(res => {
        if (res.isError && res.error?.msg) {
          setCurrentQuestion(null)
          handleClose()
          displaySnackBar(res.error.msg)
          if (pathname === '/home') {
            fetchTopQuestions()
          }
        } else {
          setCurrentQuestion(res.data.data[0])
          document.getElementById('question-modal')?.scrollTo(0, 0)
        }
      })
    }
  }, [
    setCurrentQuestion,
    activeQuestionId,
    setActiveQuestionId,
    setActiveQuestionNo,
    fetchQuestion,
    fetchTopQuestions,
    pathname,
    toggleQuestionModal,
    handleClose,
  ])

  return useMemo(() => {
    if (!activeQuestionId) {
      return null
    }

    const isMakingRequest = isLoadingQuestion || isFetchingQuestion

    const open =
      showQuestionModal &&
      !showDeleteQuestionModal &&
      !showTerminateQuestionModal &&
      !showReportQuestionModal &&
      !showNoAccessModal

    return (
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
              isMakingRequest={isMakingRequest}
              isLoadingQuestion={isLoadingQuestion}
            />
          </Modal.Content>
        </Modal>
      </TransitionablePortal>
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    questionData?.data,
    isFetchingQuestion,
    isLoadingQuestion,
    activeQuestionId,
    showQuestionModal,
    showReportQuestionModal,
    showTerminateQuestionModal,
    showDeleteQuestionModal,
    showNoAccessModal,
    queryClient,
  ])
}

export default QuestionModal
