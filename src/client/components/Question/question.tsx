import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Segment, Divider } from 'semantic-ui-react'
import { useLocation } from 'react-router-dom'
import { useSwipeable } from 'react-swipeable'
import { UseFormReset } from 'react-hook-form'
import { useQueryClient } from '@tanstack/react-query'
import isEmpty from 'lodash/isEmpty'
import values from 'lodash/values'

import { IQuestion, AccountStatus } from 'atw-shared/utils'
import { ModalName, QuestionSubmitFormValues, State } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { UserAvatar, Loader } from 'client/components'
import { useQuestionContext } from 'client/hooks'

import {
  displaySnackBar,
  isAccountConfirmed,
  startQuestionSocket,
  stopQuestionSocket,
} from 'client/services'

import {
  useGetTopQuestions,
  useGetQuestions,
  useGetQuestion,
  useCreateAnswer,
  useUpdateAnswer,
} from 'client/api'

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
    currentQuestions,
    setCurrentQuestion,
    setCurrentQuestions,
    isInReanswerMode,
    setIsInReanswerMode,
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
    let question = data
    if (!question) {
      if (pathname === '/home') {
        question = topQuestionsData?.data.find(q => q._id === questionId)
      } else if (pathname === '/browse') {
        question = questionsData?.data.find(q => q._id === questionId)
      } else if (pathname === '/create') {
        question = newQuestion
      }
    }
    setCurrentQuestion(question)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, newQuestion, questionId])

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

  const { refetch: refetchQuestion } = useGetQuestion({
    questionId: currentQuestion?._id.toString(),
  })

  const { mutateAsync: createAnswer, isLoading: isCreatingAnswer } = useCreateAnswer()
  const { mutateAsync: updateAnswer, isLoading: isUpdatingAnswer } = useUpdateAnswer()

  const onSubmit = async (
    formValues: QuestionSubmitFormValues,
    reset: UseFormReset<QuestionSubmitFormValues>
  ): Promise<unknown> => {
    if (isAccountConfirmed(accountStatus)) {
      if (!values(formValues.votes).some(selected => selected)) return

      if (!isInReanswerMode) {
        return createAnswer({ question: currentQuestion, formValues })
          .then(() => {
            refetchQuestion().then(
              () => reset(),
              () => reset()
            )
          })
          .catch(err => {
            if (err?.msg) {
              displaySnackBar(err.msg)
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
            }
          })
      } else {
        return updateAnswer({ question: currentQuestion, formValues })
          .then(() => {
            refetchQuestion().then(
              () => {
                reset()
                setIsInReanswerMode(false)
              },
              () => {
                reset()
                setIsInReanswerMode(false)
              }
            )
          })
          .catch(err => {
            if (err?.msg) {
              displaySnackBar(err.msg)
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
            }
          })
      }
    } else {
      dispatch(toggleModal(ModalName.NoAccessModal, true))
    }
  }

  const useSwipeHandlers = pathname !== '/question'

  const displaySubmitForm =
    !currentQuestion?.answeredStats ||
    isEmpty(currentQuestion?.answeredStats) ||
    isInReanswerMode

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

  const displayNav =
    ['/home', '/browse'].includes(pathname) && currentQuestions?.data.length > 1

  if (!currentQuestion) return null

  return (
    <>
      <div>
        <div className={styles.topBar}>
          <div>
            <ContextMenu />
          </div>
          <div>{displayNav && <Nav />}</div>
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
            {displaySubmitForm ? (
              <SubmitForm
                question={currentQuestion}
                isInReanswerMode={isInReanswerMode}
                setIsInReanswerMode={setIsInReanswerMode}
                onSubmit={onSubmit}
                isLoading={isCreatingAnswer || isUpdatingAnswer}
              />
            ) : (
              <Stats currentQuestion={currentQuestion} />
            )}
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
