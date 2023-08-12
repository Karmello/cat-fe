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
import Nav from './Nav/nav'
import Categories from './Categories/categories'
import QuestionInfo from './QuestionInfo/question-info'
import QuestionText from './QuestionText/question-text'
import SubmitForm from './SubmitForm/submit-form'
import Stats from './Stats/stats'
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

  useEffect(() => {
    if (!isInReanswerMode && data?.answeredStats && !isEmpty(data?.answeredStats)) {
      startQuestionSocket(queryClient, data._id.toString())
    } else {
      stopQuestionSocket()
    }
  }, [queryClient, dispatch, data?._id, data?.answeredStats, isInReanswerMode])

  useEffect(() => {
    setIsMakingRequest(isMakingRequest)
  }, [isMakingRequest, setIsMakingRequest])

  const { data: questionsData } = useGetQuestions({
    params: {
      filter: tab,
      userFilter: user,
      search,
      categories,
      pageNo,
    },
  })

  useEffect(() => {
    setCurrentQuestions(questionsData)
  }, [questionsData, setCurrentQuestions])

  const { data: topQuestionsData } = useGetTopQuestions()

  useEffect(() => {
    let question = data
    if (!question) {
      if (pathname === '/home') {
        question = topQuestionsData?.data.find(q => q._id === questionId)
        setCurrentQuestions(topQuestionsData)
      } else if (pathname === '/browse') {
        question = questionsData?.data.find(q => q._id === questionId)
        setCurrentQuestions(questionsData)
      } else if (pathname === '/create') {
        question = newQuestion
      }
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

  const useSwipeHandlers = pathname !== '/question'

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      document.getElementById('question-nav-next')?.click()
    },
    onSwipedRight: () => {
      document.getElementById('question-nav-prev')?.click()
    },
  })

  const onAvatarClick = () => {
    window.open('/profile?_id=' + currentQuestion.creatorId, '_blank')
  }

  if (!currentQuestion) return null

  return (
    <>
      <div>
        <div className={styles.topBar}>
          <div>
            <ContextMenu />
          </div>
          <div>
            <Nav />
          </div>
        </div>
        <div {...(useSwipeHandlers ? swipeHandlers : {})}>
          <Segment basic>
            <div className={styles.infoSection}>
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
            <QuestionInfo />
            <QuestionText />
          </Segment>
          <div
            className={styles.mainSection}
            style={{
              visibility: isMakingRequest ? 'hidden' : 'visible',
            }}
          >
            <SubmitForm />
            <Stats />
            <Divider section />
            <ActionBtns />
          </div>
        </div>
      </div>
      <Divider hidden />
      <Loader active={isMakingRequest} />
    </>
  )
}

export default Question
