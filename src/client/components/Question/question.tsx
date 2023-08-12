import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Segment, Divider } from 'semantic-ui-react'
import { useLocation } from 'react-router-dom'
import { useSwipeable } from 'react-swipeable'
import { useQueryClient } from '@tanstack/react-query'
import isEmpty from 'lodash/isEmpty'

import { IQuestion, AccountStatus } from 'atw-shared/utils'
import { State } from 'client/utils'
import { UserAvatar, Loader } from 'client/components'
import { useQuestionContext } from 'client/hooks'
import { startQuestionSocket, stopQuestionSocket } from 'client/services'
import { useGetTopQuestions, useGetQuestions } from 'client/api'

import ContextMenu from './ContextMenu/context-menu'
import Navigation from './Navigation/navigation'
import Categories from './Categories/categories'
import TitleBox from './TitleBox/title-box'
import SubmitForm from './SubmitForm/submit-form'
import VotingDetails from './VotingDetails/voting-details'
import ActionBtns from './ActionBtns/action-btns'

import styles from './question.module.scss'

type Props = {
  data: IQuestion
  isMakingRequest: boolean
}

const Question = ({ data, isMakingRequest }: Props) => {
  const { pathname } = useLocation()
  const dispatch = useDispatch()
  const queryClient = useQueryClient()

  const {
    currentQuestion,
    setCurrentQuestion,
    setCurrentQuestions,
    isInReanswerMode,
    setIsMakingRequest,
  } = useQuestionContext()

  const { tab, user, categories, search, pageNo } = useSelector(
    (state: State) => state.page.BROWSE_QUESTIONS_PAGE
  )

  const { accountStatus } = useSelector((state: State) => state.app)
  const { questionId } = useSelector((state: State) => state.modal.QUESTION_MODAL)
  const { newQuestion } = useSelector((state: State) => state.api)

  const { data: questionsData } = useGetQuestions({
    params: {
      filter: tab,
      userFilter: user,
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
    let question = data
    if (pathname === '/home') {
      if (!question) question = topQuestionsData?.data.find(q => q._id === questionId)
      setCurrentQuestions(topQuestionsData)
    } else if (pathname === '/browse') {
      if (!question) question = questionsData?.data.find(q => q._id === questionId)
      setCurrentQuestions(questionsData)
    } else if (pathname === '/create') {
      question = data || newQuestion
      setCurrentQuestions(null)
    }
    setCurrentQuestion(question)
  }, [
    data,
    newQuestion,
    questionId,
    pathname,
    questionsData,
    topQuestionsData,
    setCurrentQuestion,
    setCurrentQuestions,
  ])

  useEffect(() => {
    setIsMakingRequest(isMakingRequest)
  }, [isMakingRequest, setIsMakingRequest])

  useEffect(() => {
    if (!isInReanswerMode && data?.answeredStats && !isEmpty(data?.answeredStats)) {
      startQuestionSocket(queryClient, data._id.toString())
    } else {
      stopQuestionSocket()
    }
  }, [queryClient, dispatch, data?._id, data?.answeredStats, isInReanswerMode])

  if (!currentQuestion) return null

  const onAvatarClick = () => {
    window.open('/profile?_id=' + currentQuestion.creatorId, '_blank')
  }

  const useSwipeHandlers = ['/home', '/browse', '/random'].includes(pathname)

  console.log({
    isInReanswerMode,
    currentQuestion,
  })

  const displayVotingDetails =
    !isInReanswerMode &&
    (currentQuestion?.terminatedAt || currentQuestion?.answeredStats?.byRequestor?.length)

  return (
    <>
      <div {...(useSwipeHandlers ? swipeHandlers : {})}>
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
        <Segment basic padded>
          <div className={styles.categoriesAndAvatarSection}>
            <div>
              <Categories />
            </div>
            <div>
              <UserAvatar
                userId={String(currentQuestion.creatorId)}
                size="M"
                onClick={accountStatus !== AccountStatus.UNKNOWN && onAvatarClick}
              />
            </div>
          </div>
        </Segment>
        <Divider hidden section />
        <div
          className={styles.mainSection}
          style={{
            visibility: isMakingRequest ? 'hidden' : 'visible',
          }}
        >
          {displayVotingDetails ? <VotingDetails /> : <SubmitForm />}
          <Divider section />
          <ActionBtns />
        </div>
        <Divider hidden />
      </div>
      <Loader active={isMakingRequest} />
    </>
  )
}

export default Question
