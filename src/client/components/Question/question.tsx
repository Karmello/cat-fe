import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSwipeable } from 'react-swipeable'
import { useQueryClient } from '@tanstack/react-query'
import isEmpty from 'lodash/isEmpty'

import { IQuestion } from 'cat-shared/utils'
import { AppDivider, AppHeader, AppLoader } from 'client/ui-building-blocks'
import { startQuestionSocket, stopQuestionSocket } from 'client/services'
import { useAppContext } from 'client/hooks'

import {
  QuestionMeta,
  QuestionVoteResults,
  QuestionSubmitForm,
} from 'client/components/Question'

import ReportQuestionModal from './ReportQuestionModal/report-question-modal'
import DeleteQuestionModal from './DeleteQuestionModal/delete-question-modal'

type Props = {
  question?: IQuestion
  previewMode?: boolean
  isFetchingQuestion?: boolean
  isFetchingAnswers?: boolean
  refetchQuestion?: () => Promise<unknown>
}

const Question = ({
  question = null,
  previewMode = false,
  isFetchingQuestion = false,
  isFetchingAnswers = false,
  refetchQuestion = null,
}: Props) => {
  const { pathname } = useLocation()
  const queryClient = useQueryClient()

  const { authUser } = useAppContext()

  // mobile swipe handlers
  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      document.getElementById('question-nav-next')?.click()
    },
    onSwipedRight: () => {
      document.getElementById('question-nav-prev')?.click()
    },
  })

  // const question = questionData?.data[0]

  // managing sockets
  useEffect(() => {
    if (!previewMode) {
      if (question?.answeredStats && !isEmpty(question?.answeredStats)) {
        startQuestionSocket(queryClient, question._id.toString())
      } else {
        stopQuestionSocket()
      }
    }
  }, [previewMode, queryClient, question?._id, question?.answeredStats])

  if (previewMode) {
    return (
      <>
        <AppDivider size="xsmall" />
        <QuestionMeta question={question} />
        <AppDivider size="medium" />
        <AppHeader text={question.text} size="large" />
        <AppDivider size="small" />
        <QuestionSubmitForm question={question} previewMode />
      </>
    )
  } else {
    const questionId = question?._id?.toString() || null

    const hasBeenAnswered =
      authUser && question && question?.answeredStats?.byRequestor.length > 0

    const useSwipeHandlers = ['/home', '/browse', '/random'].includes(pathname)

    return (
      <AppLoader active={isFetchingQuestion || !questionId}>
        <div {...(useSwipeHandlers ? swipeHandlers : {})}>
          <AppDivider size="xsmall" />
          <QuestionMeta question={question} />
          <AppDivider size="medium" />
          <AppHeader text={question?.text} size="large" />
          <AppDivider size="small" />
          <AppLoader active={isFetchingAnswers}>
            {hasBeenAnswered ? (
              <QuestionVoteResults question={question} />
            ) : (
              <QuestionSubmitForm
                question={question}
                previewMode={previewMode}
                onSubmitSuccess={refetchQuestion}
              />
            )}
          </AppLoader>
          <ReportQuestionModal questionId={questionId} />
          <DeleteQuestionModal questionId={questionId} />
        </div>
      </AppLoader>
    )
  }
}

export default Question
