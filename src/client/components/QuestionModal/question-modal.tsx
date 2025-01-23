import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'

import { IQuestion } from 'cat-shared/utils'
import { AppModalDialog, AppGroup, AppButton } from 'client/ui-building-blocks'
import { Question } from 'client/components'
import { usePage, useQuestion } from 'client/hooks'

import { type TGetQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import { QuestionModalHeader } from './QuestionModalHeader'
import { useCallback } from 'react'

type Props = {
  questionsData?: TGetQuestionsData
  question: IQuestion | null
  open: boolean
  loading?: boolean
}

const QuestionModal = ({
  questionsData = { count: 0, data: [] },
  question = null,
  open,
  loading = false,
}: Props) => {
  const { t } = useTranslation()
  const { pathname } = useLocation()

  const { navigateTo } = usePage()

  const questionId = question?._id.toString() || null

  const {
    question: questionData,
    isQuestionBeingFetched,
    isQuestionBeingSubmitted,
    handleQuestionSubmission,
  } = useQuestion(questionId)

  const onClose = () => {
    navigateTo({ path: pathname, preventScroll: true })
  }

  const onPrevClick = useCallback(
    () => document.getElementById('question-nav-prev')?.click(),
    []
  )
  const onNextClick = useCallback(
    () => document.getElementById('question-nav-next')?.click(),
    []
  )

  return (
    <AppModalDialog
      open={open}
      loading={loading}
      size="small"
      onClose={onClose}
      Header={
        <QuestionModalHeader
          questionsData={questionsData}
          question={{ ...questionData, ...question }}
          isDisabled={isQuestionBeingFetched || isQuestionBeingSubmitted}
        />
      }
      Content={
        <Question
          question={{ ...questionData, ...question }}
          isBeingSubmitted={isQuestionBeingSubmitted}
          areResultsBeingLoaded={!questionData || isQuestionBeingFetched}
          handleQuestionSubmission={handleQuestionSubmission}
        />
      }
      Actions={
        <AppGroup
          fullWidth="mobile"
          alignment="horizontal"
          position="right"
          gapSize="xxsmall"
        >
          <AppButton
            variant="outlined"
            text={t('common.buttons.close')}
            onClick={onClose}
            size="small"
          />
          <AppButton
            variant="success"
            text={t('common.buttons.prev')}
            onClick={onPrevClick}
            size="small"
          />
          <AppButton
            variant="success"
            text={t('common.buttons.next')}
            onClick={onNextClick}
            size="small"
          />
        </AppGroup>
      }
    />
  )
}

export default QuestionModal
