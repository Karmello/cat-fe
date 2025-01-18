import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import qs from 'qs'

import { AppSegment } from 'client/ui-building-blocks'
import { Question } from 'client/components'
import { useGetQuestion } from 'client/api'
import { QuestionContextMenu } from 'client/components/Question'

const QuestionPage = () => {
  const { t } = useTranslation()
  const { search } = useLocation()

  const _id = qs.parse(search.substring(1))._id as string

  const {
    data,
    isLoading,
    isFetching,
    refetch: fetchQuestion,
  } = useGetQuestion({ questionId: _id })

  useEffect(() => {
    fetchQuestion()
  }, [fetchQuestion])

  const question = data?.data[0] || null

  return (
    <AppSegment
      maxWidth="medium"
      centered
      headerProps={{
        text: t('question.header'),
        iconProps: { name: 'QUESTION_CIRCLE' },
        marginBottom: 'xsmall',
        rightSlot: (
          <QuestionContextMenu
            question={question}
            isDisabled={isLoading || isFetching || !question}
            pointing="top right"
          />
        ),
      }}
    >
      <Question question={question} isFetchingQuestion={isLoading || isFetching} />
    </AppSegment>
  )
}

export default QuestionPage
