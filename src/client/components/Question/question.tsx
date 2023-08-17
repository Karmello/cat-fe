import { useEffect, useLayoutEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Segment, Divider } from 'semantic-ui-react'
import { useLocation } from 'react-router-dom'
import { useSwipeable } from 'react-swipeable'
import { useQueryClient } from '@tanstack/react-query'
import isEmpty from 'lodash/isEmpty'

import { IQuestion } from 'atw-shared/utils'
import { State } from 'client/utils'
import { Loader } from 'client/components'
import { useAppContext, useQuestionContext } from 'client/hooks'
import { startQuestionSocket, stopQuestionSocket } from 'client/services'
import { useGetTopQuestions, useGetQuestions, useCreateQuestion } from 'client/api'

import ContextMenu from './ContextMenu/context-menu'
import Navigation from './Navigation/navigation'
import TitleBox from './TitleBox/title-box'
import SubmitForm from './SubmitForm/submit-form'
import VotingDetails from './VotingDetails/voting-details'
import ActionBtns from './ActionBtns/action-btns'

import styles from './question.module.scss'

type Props = {
  data: IQuestion
  isMakingRequest: boolean
  isLoadingQuestion?: boolean
}

const Question = ({ data, isMakingRequest, isLoadingQuestion }: Props) => {
  const { pathname } = useLocation()
  const dispatch = useDispatch()
  const queryClient = useQueryClient()

  const [displayVotingDetails, setDisplayVotingDetails] = useState<boolean>(false)

  const { browseQuestionsPageState } = useAppContext()

  const {
    currentQuestion,
    setCurrentQuestion,
    setCurrentQuestions,
    isInReanswerMode,
    setIsMakingRequest,
  } = useQuestionContext()

  const { data: createQuestionData } = useCreateQuestion()

  const { tabKey, user, categories, search, pageNo } = browseQuestionsPageState

  const { questionId } = useSelector((state: State) => state.modal.QUESTION_MODAL)
  const { user: authUser } = useSelector((state: State) => state.api)

  const { data: questionsData } = useGetQuestions({
    params: {
      filter: tabKey,
      user,
      search,
      categories,
      pageNo,
    },
  })

  const { data: topQuestionsData } = useGetTopQuestions()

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

  useEffect(() => {
    if (pathname === '/home') {
      setCurrentQuestions(topQuestionsData)
      setCurrentQuestion(data || topQuestionsData?.data.find(q => q._id === questionId))
    } else if (pathname === '/browse') {
      setCurrentQuestions(questionsData)
      setCurrentQuestion(data || questionsData?.data.find(q => q._id === questionId))
    } else if (pathname === '/create') {
      setCurrentQuestions(null)
      setCurrentQuestion(data || createQuestionData?.question)
    } else if (['/random', '/question'].includes(pathname)) {
      setCurrentQuestions(null)
      setCurrentQuestion(data || null)
    } else {
      setCurrentQuestions(null)
      setCurrentQuestion(null)
    }
  }, [
    data,
    createQuestionData?.question,
    questionId,
    pathname,
    questionsData,
    topQuestionsData,
    setCurrentQuestion,
    setCurrentQuestions,
  ])

  useLayoutEffect(() => {
    if (!isMakingRequest) {
      if (
        authUser &&
        (currentQuestion?.terminatedAt ||
          (!isInReanswerMode && currentQuestion?.answeredStats?.byRequestor.length > 0))
      ) {
        setDisplayVotingDetails(true)
      } else {
        setDisplayVotingDetails(false)
      }
    }
  }, [authUser, isInReanswerMode, currentQuestion, isMakingRequest])

  useEffect(() => {
    if (!isInReanswerMode && data?.answeredStats && !isEmpty(data?.answeredStats)) {
      startQuestionSocket(queryClient, data._id.toString())
    } else {
      stopQuestionSocket()
    }
  }, [queryClient, dispatch, data?._id, data?.answeredStats, isInReanswerMode])

  if (!currentQuestion) return null

  const useSwipeHandlers = ['/home', '/browse', '/random'].includes(pathname)

  return (
    <>
      <div {...(useSwipeHandlers ? swipeHandlers : {})}>
        <div className={styles.verticalStretch}>
          <div className={styles.topBar}>
            <div>
              <ContextMenu />
            </div>
            <div>
              <Navigation />
            </div>
          </div>
          <Divider hidden />
          <TitleBox />
          <Segment basic>
            <Divider hidden />
            {!isLoadingQuestion && (
              <>{displayVotingDetails ? <VotingDetails /> : <SubmitForm />}</>
            )}
          </Segment>
        </div>
        {!isLoadingQuestion && (
          <>
            <Divider section />
            <ActionBtns />
          </>
        )}
        <Divider hidden />
      </div>
      <Loader active={isMakingRequest} />
    </>
  )
}

export default Question
