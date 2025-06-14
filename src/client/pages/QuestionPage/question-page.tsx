import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import qs from 'qs'

import { GenericError, Question } from 'client/components'
import { QuestionContextMenu } from 'client/components/Question'
import { useQuestion } from 'client/hooks'
import { Section } from '@karmello/ui-bb'

const QuestionPage = () => {
  const { t } = useTranslation('cat')
  const { search } = useLocation()

  const _id = qs.parse(search.substring(1))._id as string

  const {
    data,
    isQuestionBeingFetched,
    isQuestionBeingSubmitted,
    isQuestionError,
    handleQuestionSubmission,
  } = useQuestion(_id)

  const question = data?.data[0] || null

  const renderQuestion = useMemo(() => {
    return (
      <Question
        question={question}
        isBeingFetched={isQuestionBeingFetched}
        isBeingSubmitted={isQuestionBeingSubmitted}
        handleQuestionSubmission={handleQuestionSubmission}
      />
    )
  }, [question, isQuestionBeingFetched, isQuestionBeingSubmitted])

  if (!_id || isQuestionError) {
    return <GenericError />
  }

  return (
    <Section
      title={t('question.header')}
      iconName="question circle"
      RightSlot={
        <QuestionContextMenu
          question={question}
          isDisabled={isQuestionBeingFetched || isQuestionBeingSubmitted}
          pointing="top right"
        />
      }
    >
      {renderQuestion}
    </Section>
  )
}

export default QuestionPage
