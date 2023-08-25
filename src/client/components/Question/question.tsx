import { useEffect, useState } from 'react'
import { Segment, Divider } from 'semantic-ui-react'
import { useLocation } from 'react-router-dom'
import { UseFormReset } from 'react-hook-form'
import { useSwipeable } from 'react-swipeable'
import { useQueryClient } from '@tanstack/react-query'
import isEmpty from 'lodash/isEmpty'
import values from 'lodash/values'

import { QuestionSubmitFormValues } from 'client/utils'
import { Loader } from 'client/components'
import { useAppContext, useModalDialogContext, usePage } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import {
  useGetQuestion,
  useCreateAnswer,
  useUpdateAnswer,
  useGetTopQuestions,
} from 'client/api'

import {
  getAccountStatus,
  isAccountConfirmed,
  startQuestionSocket,
  stopQuestionSocket,
  displaySnackBar,
} from 'client/services'

import ContextMenu from './ContextMenu/context-menu'
import Navigation from './Navigation/navigation'
import RandomNavigation from './RandomNavigation/random-navigation'
import TitleBox from './TitleBox/title-box'
import SubmitForm from './SubmitForm/submit-form'
import VotingDetails from './VotingDetails/voting-details'
import ActionBtns from './ActionBtns/action-btns'

import styles from './question.module.scss'

type Props = {
  questionId: string
  questionsData?: TQuestionsData
  setQuestionId?: (questionId: string) => void
}

const Question = ({ questionId, questionsData, setQuestionId }: Props) => {
  const { pathname } = useLocation()
  const queryClient = useQueryClient()

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const { navigateTo } = usePage()
  const { toggleNoAccessModal, toggleQuestionModal, showQuestionModal } =
    useModalDialogContext()

  const { authUser, isInReanswerMode, setIsInReanswerMode } = useAppContext()
  const accountStatus = getAccountStatus(authUser)

  const {
    data: questionData,
    refetch: fetchQuestion,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({ questionId })

  useEffect(() => {
    const runAsync = async () => {
      if (showQuestionModal && isLoadingQuestion) {
        await new Promise(resolve => setTimeout(resolve, 250))
      }
      fetchQuestion().then(res => {
        if (res.isError && res.error?.msg) {
          toggleQuestionModal(false)
          displaySnackBar(res.error.msg)
          if (pathname === '/question') {
            setTimeout(() => {
              navigateTo({ path: '/home' })
            })
          } else if (pathname === '/home') {
            fetchTopQuestions()
          }
        } else {
          document.getElementById('question-modal')?.scrollTo(0, 0)
        }
      })
    }
    if (questionId) {
      runAsync()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionId])

  const { mutateAsync: createAnswer, isLoading: isCreatingAnswer } = useCreateAnswer()
  const { mutateAsync: updateAnswer, isLoading: isUpdatingAnswer } = useUpdateAnswer()
  const { refetch: fetchTopQuestions } = useGetTopQuestions({ showQuestionModal })

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      document.getElementById('question-nav-next')?.click()
    },
    onSwipedRight: () => {
      document.getElementById('question-nav-prev')?.click()
    },
  })

  const onSubmit = async (
    formValues: QuestionSubmitFormValues,
    reset: UseFormReset<QuestionSubmitFormValues>
  ): Promise<unknown> => {
    if (isFetchingQuestion || isCreatingAnswer || isUpdatingAnswer) return

    if (isAccountConfirmed(accountStatus)) {
      if (!values(formValues.votes).some(selected => selected)) return

      const onSuccess = () => {
        fetchQuestion().then(res => {
          reset()
          setIsInReanswerMode(false)
          setIsSubmitting(false)
          if (res.isError && res.error?.msg) {
            toggleQuestionModal(false)
            displaySnackBar(res.error.msg)
          } else {
            document.getElementById('question-modal')?.scrollTo(0, 0)
          }
        })
      }

      const onError = err => {
        if (err?.msg) {
          setIsSubmitting(false)
          toggleQuestionModal(false)
          displaySnackBar(err.msg)
        }
      }

      if (!isInReanswerMode) {
        return createAnswer({ questionId, formValues }).then(onSuccess).catch(onError)
      } else {
        return updateAnswer({ questionId, formValues }).then(onSuccess).catch(onError)
      }
    } else {
      toggleNoAccessModal(true)
    }
  }

  const question = questionData?.data[0]

  useEffect(() => {
    if (
      !isInReanswerMode &&
      question?.answeredStats &&
      !isEmpty(question?.answeredStats)
    ) {
      startQuestionSocket(queryClient, question._id.toString())
    } else {
      stopQuestionSocket()
    }
  }, [queryClient, question?._id, question?.answeredStats, isInReanswerMode])

  const useSwipeHandlers = ['/home', '/browse', '/random'].includes(pathname)

  const displayVotingDetails =
    authUser &&
    question &&
    (question.terminatedAt ||
      (!isInReanswerMode && question.answeredStats?.byRequestor.length > 0))

  const isDisabled =
    isLoadingQuestion || isFetchingQuestion || isCreatingAnswer || isUpdatingAnswer

  return (
    <>
      <div {...(useSwipeHandlers ? swipeHandlers : {})}>
        <div className={styles.verticalStretch}>
          <div className={styles.topBar}>
            <div>
              <ContextMenu
                question={question}
                isInReanswerMode={isInReanswerMode}
                setIsInReanswerMode={setIsInReanswerMode}
                isDisabled={isDisabled}
              />
            </div>
            <div>
              {pathname === '/random' ? (
                <RandomNavigation
                  isSubmitting={isSubmitting}
                  isFetchingQuestion={isFetchingQuestion}
                  isLoadingQuestion={isLoadingQuestion}
                />
              ) : (
                <Navigation
                  questionId={question?._id.toString()}
                  setQuestionId={setQuestionId}
                  questionsData={questionsData}
                  isInReanswerMode={isInReanswerMode}
                  isDisabled={isDisabled}
                />
              )}
            </div>
          </div>
          <Divider hidden />
          <TitleBox question={question} questionsData={questionsData} />
          {question && (
            <Segment basic>
              <Divider hidden />
              {displayVotingDetails ? (
                <VotingDetails question={question} />
              ) : (
                <SubmitForm
                  question={question}
                  isFetchingQuestion={isFetchingQuestion}
                  isCreatingAnswer={isCreatingAnswer}
                  isUpdatingAnswer={isUpdatingAnswer}
                  isInReanswerMode={isInReanswerMode}
                  setIsInReanswerMode={setIsInReanswerMode}
                  onSubmit={onSubmit}
                  isSubmitting={isSubmitting}
                  setIsSubmitting={setIsSubmitting}
                />
              )}
            </Segment>
          )}
        </div>
        {question && (
          <>
            <Divider section />
            <ActionBtns question={question} />
            <Divider hidden />
          </>
        )}
      </div>
      <Loader active={isLoadingQuestion} />
    </>
  )
}

export default Question
