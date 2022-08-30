import { Placeholder, Divider } from 'semantic-ui-react'
import isEmpty from 'lodash/isEmpty'

import { ModalName, PageKey } from 'client/utils'
import { useStoreData, useCurrentQuestionContext } from 'client/hooks'
import { canUserFetchQuestionDetails } from 'client/hooks/useStoreData'
import { useGetQuestion, useGetTopQuestions, useGetQuestions } from 'client/api'

import ContextMenu from './ContextMenu/context-menu'
import Heading from './Heading/heading'
import Nav from './Nav/nav'
import SubmitForm from './SubmitForm/submit-form'
import Stats from './Stats/stats'

const Question = () => {
  const {
    app: { currentPageKey },
    modal,
  } = useStoreData()

  const { isInReanswerMode } = useCurrentQuestionContext()

  const { isLoading, isFetching, data } = useGetQuestion()
  const { data: questionsData } = useGetQuestions()
  const { data: topQuestionsData } = useGetTopQuestions()

  let currentQuestion = data?.data[0]
  if (!currentQuestion) {
    const { questionId } = modal[ModalName.QuestionModal]
    if (currentPageKey === PageKey.HomePage) {
      currentQuestion = topQuestionsData.data.find(q => q._id === questionId)
    } else if (currentPageKey === PageKey.BrowseQuestionsPage) {
      currentQuestion = questionsData.data.find(q => q._id === questionId)
    } else {
      return null
    }
  }

  const displayNav = currentPageKey !== PageKey.QuestionPage
  const displayLoader = (isLoading || isFetching) && canUserFetchQuestionDetails()
  const displaySubmitForm = isEmpty(currentQuestion.voting) || isInReanswerMode

  return (
    <>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1 }}>
          {displayNav && (
            <Nav
              currentQuestions={
                currentPageKey === PageKey.HomePage ? topQuestionsData : questionsData
              }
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
