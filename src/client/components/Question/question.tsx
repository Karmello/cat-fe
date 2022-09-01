import { Placeholder, Divider } from 'semantic-ui-react'
import isEmpty from 'lodash/isEmpty'
import { useLocation } from 'react-router-dom'

import { ModalName } from 'client/utils'
import { useStoreData, useCurrentQuestionContext } from 'client/hooks'
import { isAccountConfirmed } from 'client/hooks/useStoreData'
import { useGetQuestion, useGetTopQuestions, useGetQuestions } from 'client/api'

import ContextMenu from './ContextMenu/context-menu'
import Heading from './Heading/heading'
import Nav from './Nav/nav'
import SubmitForm from './SubmitForm/submit-form'
import Stats from './Stats/stats'

const Question = () => {
  const {
    modal,
    api: { newQuestion },
  } = useStoreData()
  const { pathname } = useLocation()

  const { isInReanswerMode } = useCurrentQuestionContext()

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
            />
          )}
        </div>
        <ContextMenu question={currentQuestion} />
      </div>
      <Divider hidden />
      <Heading data={currentQuestion} />
      {displayLoader ? (
        <Placeholder fluid style={{ height: '8px' }}>
          <Placeholder.Image rectangular />
        </Placeholder>
      ) : displaySubmitForm ? (
        <SubmitForm currentQuestion={currentQuestion} />
      ) : (
        <Stats currentQuestion={currentQuestion} />
      )}
    </>
  )
}

export default Question
