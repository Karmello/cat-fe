import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Placeholder, Divider } from 'semantic-ui-react'
import isEmpty from 'lodash/isEmpty'
import { useLocation } from 'react-router-dom'

import { IQuestion } from 'atw-shared/utils'
import { ModalName, QuestionSubmitFormValues } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { useStoreData, useSnackBar } from 'client/hooks'
import { isAccountConfirmed } from 'client/hooks/useStoreData'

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

  const {
    modal,
    api: { newQuestion },
  } = useStoreData()

  const { data: questionsData } = useGetQuestions()
  const { data: topQuestionsData } = useGetTopQuestions()
  const { refetch: refetchQuestion } = useGetQuestion()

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

  let question = data

  if (!question) {
    const { questionId } = modal[ModalName.QuestionModal]
    if (pathname === '/home') {
      question = topQuestionsData.data.find(q => q._id === questionId)
    } else if (pathname === '/browse') {
      question = questionsData.data.find(q => q._id === questionId)
    } else if (pathname === '/create') {
      question = newQuestion
    } else {
      return null
    }
  }

  const onSubmit = async (
    values: QuestionSubmitFormValues,
    { resetForm }
  ): Promise<unknown> => {
    if (isAccountConfirmed()) {
      if (!values.answer && !values.answers.some(item => item.selected)) return

      if (!isInReanswerMode) {
        return createAnswer({ question, formValues: values }).then(() => {
          refetchQuestion().then(() => {
            resetForm()
          })
        })
      } else {
        return updateAnswer({ question, formValues: values }).then(() => {
          refetchQuestion().then(() => {
            resetForm()
            setIsInReanswerMode(false)
          })
        })
      }
    } else {
      dispatch(toggleModal(ModalName.NoAccessModal, true))
      return Promise.reject()
    }
  }

  const displayNav = pathname !== '/question'
  const displayLoader = isMakingRequest && isAccountConfirmed()
  const displaySubmitForm = isEmpty(question.voting) || isInReanswerMode

  return (
    <>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1 }}>
          {displayNav && (
            <Nav
              currentQuestions={pathname === '/home' ? topQuestionsData : questionsData}
              isBlocked={isMakingRequest}
            />
          )}
        </div>
        <ContextMenu
          question={question}
          isInReanswerMode={isInReanswerMode}
          setIsInReanswerMode={setIsInReanswerMode}
          isDisabled={isMakingRequest || isCreatingAnswer || isUpdatingAnswer}
        />
      </div>
      <Divider hidden />
      <Heading data={question} />
      {displayLoader ? (
        <Placeholder fluid style={{ height: '8px' }}>
          <Placeholder.Image rectangular />
        </Placeholder>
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
    </>
  )
}

export default Question
