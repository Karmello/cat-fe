import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Divider, Segment, Button } from 'semantic-ui-react'
import { useLocation } from 'react-router-dom'
import { useSwipeable } from 'react-swipeable'
import { UseFormReset } from 'react-hook-form'
import isEmpty from 'lodash/isEmpty'
import values from 'lodash/values'

import { IQuestion } from 'atw-shared/utils'
import { ModalName, QuestionSubmitFormValues, State } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { useSnackBar, useStoreData } from 'client/hooks'

import {
  useGetTopQuestions,
  useGetQuestions,
  useGetQuestion,
  useCreateAnswer,
  useUpdateAnswer,
} from 'client/api'

import ContextMenu from './ContextMenu/context-menu'
import Heading from './Heading/heading'
import Nav from './Nav/nav'
import SubmitForm from './SubmitForm/submit-form'
import Stats from './Stats/stats'

type Props = {
  data: IQuestion
  isMakingRequest: boolean
}

const Question = ({ data, isMakingRequest }: Props) => {
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)
  const { pathname } = useLocation()
  const dispatch = useDispatch()
  const { displaySnackBar } = useSnackBar()
  const { isAccountConfirmed } = useStoreData()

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

  let question = data

  if (!question) {
    if (pathname === '/home') {
      question = topQuestionsData?.data.find(q => q._id === questionId)
    } else if (pathname === '/browse') {
      question = questionsData.data.find(q => q._id === questionId)
    } else if (pathname === '/create') {
      question = newQuestion
    }
  }

  const { refetch: refetchQuestion } = useGetQuestion({
    questionId: question?._id.toString(),
  })

  const { mutateAsync: createAnswer, isLoading: isCreatingAnswer } = useCreateAnswer({
    onError: err => {
      refetchQuestion()
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const { mutateAsync: updateAnswer, isLoading: isUpdatingAnswer } = useUpdateAnswer({
    onError: err => {
      refetchQuestion()
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const onSubmit = async (
    formValues: QuestionSubmitFormValues,
    reset: UseFormReset<QuestionSubmitFormValues>
  ): Promise<unknown> => {
    if (isAccountConfirmed(accountStatus)) {
      if (!values(formValues.votes).some(selected => selected)) return

      if (!isInReanswerMode) {
        return createAnswer({ question, formValues }).then(() => {
          refetchQuestion().then(() => {
            reset()
          })
        })
      } else {
        return updateAnswer({ question, formValues }).then(() => {
          refetchQuestion().then(() => {
            reset()
            setIsInReanswerMode(false)
          })
        })
      }
    } else {
      dispatch(toggleModal(ModalName.NoAccessModal, true))
      return Promise.reject()
    }
  }

  const onCloseIconClick = () => {
    dispatch(toggleModal(ModalName.QuestionModal, false, null))
  }

  const useSwipeHandlers = pathname !== '/question'
  const displaySubmitForm = isEmpty(question?.meta?.voting) || isInReanswerMode

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      document.getElementById('question-nav-next')?.click()
    },
    onSwipedRight: () => {
      document.getElementById('question-nav-prev')?.click()
    },
  })

  if (!question) return null

  const currentQuestions = pathname === '/home' ? topQuestionsData : questionsData
  const displayCloseBtn = pathname !== '/question' && pathname !== '/random'
  const displayNav = displayCloseBtn && currentQuestions.data.length > 1

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'flex-start' }}>
        {displayCloseBtn && <Button icon="close" onClick={onCloseIconClick} />}
        <div
          style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          {!isInReanswerMode && (
            <>
              <ContextMenu
                question={question}
                isInReanswerMode={isInReanswerMode}
                setIsInReanswerMode={setIsInReanswerMode}
                isDisabled={isMakingRequest || isCreatingAnswer || isUpdatingAnswer}
              />
              {displayNav && (
                <div style={{ marginLeft: '7px' }}>
                  <Nav currentQuestions={currentQuestions} isBlocked={isMakingRequest} />
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <Divider hidden />
      <div {...(useSwipeHandlers ? swipeHandlers : {})}>
        <Segment basic loading={isMakingRequest} style={{ padding: 0 }}>
          <Heading data={question} />
        </Segment>
        <div style={{ visibility: isMakingRequest ? 'hidden' : 'visible' }}>
          {displaySubmitForm ? (
            <SubmitForm
              question={question}
              isInReanswerMode={isInReanswerMode}
              setIsInReanswerMode={setIsInReanswerMode}
              onSubmit={onSubmit}
              isLoading={isCreatingAnswer || isUpdatingAnswer}
            />
          ) : (
            <Stats currentQuestion={question} />
          )}
        </div>
      </div>
    </>
  )
}

export default Question
