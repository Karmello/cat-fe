import { useCallback, useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { Modal, TransitionablePortal } from 'semantic-ui-react'

import { Question } from 'client/components'
import { useGetQuestion, useGetTopQuestions } from 'client/api'
import { displaySnackBar } from 'client/services'
import { useModalDialogContext } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import DeleteQuestionModal from 'client/components/Question/DeleteQuestionModal/delete-question-modal'
import TerminateQuestionModal from 'client/components/Question/TerminateQuestionModal/terminate-question-modal'
import ReportQuestionModal from 'client/components/Question/ReportQuestionModal/report-question-modal'

import styles from './question-modal.module.scss'
import Navigation from '../Question/Navigation/navigation'

type Props = {
  questionsData?: TQuestionsData
  questionId: string
  setQuestionId?: (questionId: string) => void
}

const QuestionModal = ({ questionsData, questionId, setQuestionId }: Props) => {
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

    const isMakingRequest = isLoadingQuestion || isFetchingQuestion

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
              <Navigation
                questionId={questionId}
                setQuestionId={setQuestionId}
                questionsData={questionsData}
              />
              <Question
                question={questionData?.data[0]}
                questionsData={questionsData}
                isMakingRequest={isMakingRequest}
                isLoadingQuestion={isLoadingQuestion}
              />
            </Modal.Content>
          </Modal>
        </TransitionablePortal>
        <DeleteQuestionModal questionId={questionId} />
        <TerminateQuestionModal questionId={questionId} />
        <ReportQuestionModal questionId={questionId} />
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
