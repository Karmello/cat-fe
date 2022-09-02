import { useState } from 'react'
import { Placeholder, Divider } from 'semantic-ui-react'
import isEmpty from 'lodash/isEmpty'
import { useLocation } from 'react-router-dom'

import { ModalName } from 'client/utils'
import { useStoreData } from 'client/hooks'
import { isAccountConfirmed } from 'client/hooks/useStoreData'

import {
  useGetQuestion,
  useGetTopQuestions,
  useGetQuestions,
  useCreateAnswer,
  useUpdateAnswer,
} from 'client/api'

import ContextMenu from './ContextMenu/context-menu'
import Heading from './Heading/heading'
import Nav from './Nav/nav'
import SubmitForm from './SubmitForm/submit-form'
import Stats from './Stats/stats'

const Question = () => {
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)

  const {
    modal,
    api: { newQuestion },
  } = useStoreData()

  const { pathname } = useLocation()

  const { isLoading, isFetching, data } = useGetQuestion()
  const { data: questionsData } = useGetQuestions()
  const { data: topQuestionsData } = useGetTopQuestions()

  let currentQuestion = data?.data[0]

  if (!currentQuestion) {
    const { questionId } = modal[ModalName.QuestionModal]
    if (pathname === '/home') {
      currentQuestion = topQuestionsData.data.find(q => q._id === questionId)
    } else if (pathname === '/browse') {
      currentQuestion = questionsData.data.find(q => q._id === questionId)
    } else if (pathname === '/create') {
      currentQuestion = newQuestion
    } else {
      return null
    }
  }

  const { mutateAsync: createAnswer, isLoading: isCreatingAnswer } =
    useCreateAnswer(currentQuestion)

  const { mutateAsync: updateAnswer, isLoading: isUpdatingAnswer } =
    useUpdateAnswer(currentQuestion)

  const displayNav = pathname !== '/question'
  const displayLoader = (isLoading || isFetching) && isAccountConfirmed()
  const displaySubmitForm = isEmpty(currentQuestion.voting) || isInReanswerMode

  return (
    <>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1 }}>
          {displayNav && (
            <Nav
              currentQuestions={pathname === '/home' ? topQuestionsData : questionsData}
              isBlocked={isLoading || isFetching}
            />
          )}
        </div>
        <ContextMenu
          question={currentQuestion}
          isInReanswerMode={isInReanswerMode}
          setIsInReanswerMode={setIsInReanswerMode}
          isDisabled={isLoading || isFetching || isCreatingAnswer || isUpdatingAnswer}
        />
      </div>
      <Divider hidden />
      <Heading data={currentQuestion} />
      {displayLoader ? (
        <Placeholder fluid style={{ height: '8px' }}>
          <Placeholder.Image rectangular />
        </Placeholder>
      ) : displaySubmitForm ? (
        <SubmitForm
          currentQuestion={currentQuestion}
          isInReanswerMode={isInReanswerMode}
          setIsInReanswerMode={setIsInReanswerMode}
          createAnswer={createAnswer}
          updateAnswer={updateAnswer}
        />
      ) : (
        <Stats currentQuestion={currentQuestion} />
      )}
    </>
  )
}

export default Question
