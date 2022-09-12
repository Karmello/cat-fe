import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Divider, Icon, Form } from 'semantic-ui-react'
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
  setModalSize?: (size: 'tiny' | 'large') => void
}

const Question = ({ data, isMakingRequest, setModalSize }: Props) => {
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)
  const { pathname } = useLocation()
  const dispatch = useDispatch()
  const { displaySnackBar } = useSnackBar()
  const { isAccountConfirmed } = useStoreData()

  useEffect(() => {
    if (!isEmpty(data?.voting) && setModalSize) {
      setModalSize(isInReanswerMode ? 'tiny' : 'large')
    }
  }, [isInReanswerMode, data?.voting, setModalSize])

  const { tab, user, search, pageNo } = useSelector(
    (state: State) => state.page.BROWSE_QUESTIONS_PAGE
  )

  const { accountStatus } = useSelector((state: State) => state.app)
  const { questionId } = useSelector((state: State) => state.modal.QUESTION_MODAL)
  const { newQuestion } = useSelector((state: State) => state.api)

  const { mutateAsync: createAnswer, isLoading: isCreatingAnswer } = useCreateAnswer({
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const { mutateAsync: updateAnswer, isLoading: isUpdatingAnswer } = useUpdateAnswer({
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const { data: questionsData } = useGetQuestions({
    params: {
      filter: tab,
      userFilter: user,
      search: search,
      pageNo: pageNo,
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

  const displayNav = pathname !== '/question'
  const displaySubmitForm = isEmpty(question?.voting) || isInReanswerMode

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      document.getElementById('question-nav-next').click()
    },
    onSwipedRight: () => {
      document.getElementById('question-nav-prev').click()
    },
  })

  if (!question) return null

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          {!isInReanswerMode && (
            <ContextMenu
              question={question}
              isInReanswerMode={isInReanswerMode}
              setIsInReanswerMode={setIsInReanswerMode}
              isDisabled={isMakingRequest || isCreatingAnswer || isUpdatingAnswer}
            />
          )}
        </div>
        {displayNav && (
          <>
            <Nav
              currentQuestions={pathname === '/home' ? topQuestionsData : questionsData}
              isBlocked={isMakingRequest}
            />
            <Icon
              name="window close"
              size="big"
              color="grey"
              style={{ marginLeft: 15, cursor: 'pointer' }}
              onClick={onCloseIconClick}
            />
          </>
        )}
      </div>
      <Divider hidden />
      <div {...(displayNav ? swipeHandlers : {})}>
        <Heading data={question} />
        {isMakingRequest ? (
          <Form loading style={{ paddingTop: 50, paddingBottom: 50 }} />
        ) : displaySubmitForm ? (
          <SubmitForm
            question={question}
            isInReanswerMode={isInReanswerMode}
            setIsInReanswerMode={setIsInReanswerMode}
            onSubmit={onSubmit}
          />
        ) : (
          <Stats currentQuestion={question} />
        )}
      </div>
    </>
  )
}

export default Question
