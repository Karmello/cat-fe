import { useEffect } from 'react'
import { Segment, Divider } from 'semantic-ui-react'
import { useLocation } from 'react-router-dom'
import { useSwipeable } from 'react-swipeable'
import { useQueryClient } from '@tanstack/react-query'
import isEmpty from 'lodash/isEmpty'

import { IQuestion } from 'atw-shared/utils'
import { Loader } from 'client/components'
import { useAppContext } from 'client/hooks'
import { useCreateAnswer, useUpdateAnswer } from 'client/api'
import { startQuestionSocket, stopQuestionSocket } from 'client/services'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import ContextMenu from './ContextMenu/context-menu'
import Navigation from './Navigation/navigation'
import TitleBox from './TitleBox/title-box'
import SubmitForm from './SubmitForm/submit-form'
import VotingDetails from './VotingDetails/voting-details'
import ActionBtns from './ActionBtns/action-btns'

import styles from './question.module.scss'

type Props = {
  question: IQuestion
  questionsData?: TQuestionsData
  isLoadingQuestion: boolean
  isFetchingQuestion: boolean
  setQuestionId?: (questionId: string) => void
}

const Question = ({
  question,
  questionsData,
  isLoadingQuestion,
  isFetchingQuestion,
  setQuestionId,
}: Props) => {
  const { pathname } = useLocation()
  const queryClient = useQueryClient()

  const { isLoading: isCreatingAnswer } = useCreateAnswer()
  const { isLoading: isUpdatingAnswer } = useUpdateAnswer()

  const { authUser, isInReanswerMode, setIsInReanswerMode } = useAppContext()

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      document.getElementById('question-nav-next')?.click()
    },
    onSwipedRight: () => {
      document.getElementById('question-nav-prev')?.click()
    },
  })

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
    (question?.terminatedAt ||
      (!isInReanswerMode && question?.answeredStats?.byRequestor.length > 0))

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
              <Navigation
                questionId={question?._id.toString()}
                setQuestionId={setQuestionId}
                questionsData={questionsData}
                isInReanswerMode={isInReanswerMode}
                isDisabled={isDisabled}
              />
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
                  isInReanswerMode={isInReanswerMode}
                  setIsInReanswerMode={setIsInReanswerMode}
                  isDisabled={isFetchingQuestion}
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
