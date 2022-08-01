import { Placeholder } from 'semantic-ui-react'
import isEmpty from 'lodash/isEmpty'

import { useCurrentQuestionContext } from 'client/hooks'
import { PageKey } from 'client/utils'

import ContextMenu from './ContextMenu/context-menu'
import Heading from './Heading/heading'
import Nav from './Nav/nav'
import SubmitForm from './SubmitForm/submit-form'
import Stats from './Stats/stats'

const Question = () => {
  const { currenPageKey, currentQuestion, isInReanswerMode } = useCurrentQuestionContext()

  const displayNav = currenPageKey !== PageKey.QuestionPage
  const displayPlaceholder = !currentQuestion?.voting
  const displaySubmitForm = isEmpty(currentQuestion.voting) || isInReanswerMode

  return (
    <>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1 }}>{displayNav && <Nav />}</div>
        <ContextMenu />
      </div>
      <Heading />
      {displayPlaceholder ? (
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
