import { useState } from 'react'
import { Placeholder, Divider } from 'semantic-ui-react'
import isEmpty from 'lodash/isEmpty'
import { useLocation } from 'react-router-dom'

import { IQuestion } from 'atw-shared/utils'
import { ModalName } from 'client/utils'
import { useStoreData } from 'client/hooks'
import { isAccountConfirmed } from 'client/hooks/useStoreData'

import {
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

type Props = {
  data: IQuestion
  isLoading: boolean
  isFetching: boolean
}

const Question = ({ data, isLoading, isFetching }: Props) => {
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)

  const {
    modal,
    api: { newQuestion },
  } = useStoreData()

  const { pathname } = useLocation()
  const { data: questionsData } = useGetQuestions()
  const { data: topQuestionsData } = useGetTopQuestions()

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

  const { mutateAsync: createAnswer, isLoading: isCreatingAnswer } =
    useCreateAnswer(question)

  const { mutateAsync: updateAnswer, isLoading: isUpdatingAnswer } =
    useUpdateAnswer(question)

  const displayNav = pathname !== '/question'
  const displayLoader = (isLoading || isFetching) && isAccountConfirmed()
  const displaySubmitForm = isEmpty(question.voting) || isInReanswerMode

  return (
    <>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1 }}>
          {displayNav && (
            <Nav
              currentQuestions={pathname === '/home' ? topQuestionsData : questionsData}
              isBlocked={isFetching}
            />
          )}
        </div>
        <ContextMenu
          question={question}
          isInReanswerMode={isInReanswerMode}
          setIsInReanswerMode={setIsInReanswerMode}
          isDisabled={isFetching || isCreatingAnswer || isUpdatingAnswer}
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
          currentQuestion={question}
          isInReanswerMode={isInReanswerMode}
          setIsInReanswerMode={setIsInReanswerMode}
          createAnswer={createAnswer}
          updateAnswer={updateAnswer}
        />
      ) : (
        <Stats currentQuestion={question} />
      )}
    </>
  )
}

export default Question
