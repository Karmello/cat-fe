import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { Modal, TransitionablePortal } from 'semantic-ui-react'

import { Question } from 'client/components'
import { useGetQuestion, useGetTopQuestions } from 'client/api'
import { displaySnackBar } from 'client/services'
import { QuestionContextProvider, useModalDialogContext } from 'client/hooks'

import styles from './question-modal.module.scss'

const QuestionModal = () => {
  const queryClient = useQueryClient()
  const dispatch = useDispatch()
  const { pathname } = useLocation()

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
    data,
    refetch: fetchQuestion,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({ questionId: activeQuestionId })

  const { refetch: fetchTopQuestions } = useGetTopQuestions({ showQuestionModal })

  useEffect(() => {
    if (activeQuestionId) {
      fetchQuestion().then(res => {
        if (res.isError && res.error?.msg) {
          toggleQuestionModal(false)
          setActiveQuestionId(null)
          setActiveQuestionNo(undefined)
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
    activeQuestionId,
    setActiveQuestionId,
    setActiveQuestionNo,
    fetchQuestion,
    fetchTopQuestions,
    dispatch,
    pathname,
    toggleQuestionModal,
  ])

  return useMemo(() => {
    if (!activeQuestionId) {
      return null
    }

    const onClose = () => {
      if (!queryClient.isFetching() && !queryClient.isMutating()) {
        toggleQuestionModal(false)
        setActiveQuestionId(null)
        setActiveQuestionNo(undefined)
      }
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
          onClose={onClose}
        >
          <Modal.Content className={styles.content}>
            <QuestionContextProvider>
              <Question
                data={data?.data[0]}
                isMakingRequest={isMakingRequest}
                isLoadingQuestion={isLoadingQuestion}
              />
            </QuestionContextProvider>
          </Modal.Content>
        </Modal>
      </TransitionablePortal>
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    data?.data,
    isFetchingQuestion,
    isLoadingQuestion,
    activeQuestionId,
    showQuestionModal,
    showReportQuestionModal,
    showTerminateQuestionModal,
    showDeleteQuestionModal,
    showNoAccessModal,
    dispatch,
    queryClient,
  ])
}

export default QuestionModal
