import { useEffect, useLayoutEffect, useState } from 'react'
import { Segment, Divider } from 'semantic-ui-react'
import { useLocation } from 'react-router-dom'
import { useSwipeable } from 'react-swipeable'
import { useQueryClient } from '@tanstack/react-query'
import isEmpty from 'lodash/isEmpty'

import { IQuestion } from 'atw-shared/utils'
import { Loader } from 'client/components'
import { useAppContext, useQuestionContext } from 'client/hooks'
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
  isMakingRequest: boolean
  isLoadingQuestion?: boolean
}

const Question = ({
  question,
  questionsData,
  isMakingRequest,
  isLoadingQuestion,
}: Props) => {
  const { pathname } = useLocation()
  const queryClient = useQueryClient()

  const [displayVotingDetails, setDisplayVotingDetails] = useState<boolean>(false)

  const { authUser } = useAppContext()

  const { isInReanswerMode, setIsMakingRequest } = useQuestionContext()

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      document.getElementById('question-nav-next')?.click()
    },
    onSwipedRight: () => {
      document.getElementById('question-nav-prev')?.click()
    },
  })

  useEffect(() => {
    setIsMakingRequest(isMakingRequest)
  }, [isMakingRequest, setIsMakingRequest])

  useLayoutEffect(() => {
    if (!isMakingRequest) {
      if (
        authUser &&
        (question?.terminatedAt ||
          (!isInReanswerMode && question?.answeredStats?.byRequestor.length > 0))
      ) {
        setDisplayVotingDetails(true)
      } else {
        setDisplayVotingDetails(false)
      }
    }
  }, [authUser, isInReanswerMode, question, isMakingRequest])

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

  if (!question) {
    return null
  }

  const useSwipeHandlers = ['/home', '/browse', '/random'].includes(pathname)

  return (
    <>
      <div {...(useSwipeHandlers ? swipeHandlers : {})}>
        <div className={styles.verticalStretch}>
          <div className={styles.topBar}>
            <div>
              <ContextMenu question={question} />
            </div>
            <div>
              <Navigation question={question} questionsData={questionsData} />
            </div>
          </div>
          <Divider hidden />
          <TitleBox question={question} questionsData={questionsData} />
          <Segment basic>
            <Divider hidden />
            {displayVotingDetails ? (
              <VotingDetails question={question} />
            ) : !isLoadingQuestion ? (
              <SubmitForm question={question} />
            ) : null}
          </Segment>
        </div>
        <Divider section />
        <ActionBtns question={question} />
        <Divider hidden />
      </div>
      <Loader active={isMakingRequest} />
    </>
  )
}

export default Question
