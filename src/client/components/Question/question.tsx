import { Placeholder, Divider } from 'semantic-ui-react'
import isEmpty from 'lodash/isEmpty'

import { useCurrentQuestionContext, useGetQuestion, useStoreData } from 'client/hooks'
import { PageKey } from 'client/utils'

import ContextMenu from './ContextMenu/context-menu'
import Heading from './Heading/heading'
import Nav from './Nav/nav'
import SubmitForm from './SubmitForm/submit-form'
import Stats from './Stats/stats'

const Question = () => {
  const {
    app: { currentPageKey },
  } = useStoreData()

  const { isInReanswerMode } = useCurrentQuestionContext()

  const { isLoading, data } = useGetQuestion()

  const currentQuestion = data?.data[0]
  if (!currentQuestion) return null

  const displayNav = currentPageKey !== PageKey.QuestionPage
  const displaySubmitForm = isEmpty(currentQuestion.voting) || isInReanswerMode

  return (
    <>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1 }}>{displayNav && <Nav />}</div>
        <ContextMenu />
      </div>
      <Divider hidden />
      <Heading />
      {isLoading ? (
        <Placeholder fluid style={{ height: '10px' }}>
          <Placeholder.Image rectangular />
        </Placeholder>
      ) : displaySubmitForm ? (
        <SubmitForm />
      ) : (
        <Stats />
      )}
    </>
  )
}

export default Question
