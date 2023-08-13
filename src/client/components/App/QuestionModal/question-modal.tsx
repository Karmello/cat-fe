import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { Modal, TransitionablePortal } from 'semantic-ui-react'

import { ModalName, State } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { Question } from 'client/components'
import { useGetQuestion, useGetTopQuestions } from 'client/api'
import { displaySnackBar } from 'client/services'
import { QuestionContextProvider } from 'client/hooks'

import styles from './question-modal.module.scss'

const QuestionModal = () => {
  const modal = useSelector((state: State) => state.modal)
  const queryClient = useQueryClient()
  const dispatch = useDispatch()
  const { pathname } = useLocation()

  const questionModal = modal[ModalName.QuestionModal]
  const deleteQuestionModal = modal[ModalName.DeleteQuestionModal]
  const terminateQuestionModal = modal[ModalName.TerminateQuestionModal]
  const reportQuestionModal = modal[ModalName.ReportQuestionModal]
  const noAccessModal = modal[ModalName.NoAccessModal]

  const {
    data,
    refetch: fetchQuestion,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({ questionId: questionModal.questionId })

  const { refetch: fetchTopQuestions } = useGetTopQuestions()

  useEffect(() => {
    if (questionModal.questionId) {
      fetchQuestion().then(res => {
        if (res.isError && res.error?.msg) {
          dispatch(toggleModal(ModalName.QuestionModal, false, null))
          displaySnackBar(res.error.msg)
          if (pathname === '/home') {
            fetchTopQuestions()
          }
        } else {
          document.getElementById('question-modal')?.scrollTo(0, 0)
        }
      })
    }
  }, [questionModal.questionId, fetchQuestion, fetchTopQuestions, dispatch, pathname])

  return useMemo(() => {
    if (!questionModal.questionId) {
      return null
    }

    const onClose = () => {
      if (!queryClient.isFetching() && !queryClient.isMutating()) {
        dispatch(toggleModal(ModalName.QuestionModal, false, null))
      }
    }

    const isMakingRequest = isLoadingQuestion || isFetchingQuestion

    const open =
      questionModal.open &&
      !deleteQuestionModal.open &&
      !terminateQuestionModal.open &&
      !reportQuestionModal.open &&
      !noAccessModal.open

    return (
      <TransitionablePortal
        open={questionModal.open}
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
    questionModal.questionId,
    questionModal.open,
    reportQuestionModal.open,
    terminateQuestionModal.open,
    deleteQuestionModal.open,
    noAccessModal.open,
    dispatch,
    queryClient,
  ])
}

export default QuestionModal
