import { useEffect, useCallback } from 'react'
import { useTranslation } from 'react-i18next'

import {
  AppButton,
  AppDivider,
  AppParagraph,
  AppSegment,
} from 'client/ui-building-blocks'

import { Question } from 'client/components'
import { QuestionContextMenu } from 'client/components/Question'
import { displaySnackBar } from 'client/services'
import { useAppContext } from 'client/hooks'
import { useGetRandomQuestionsIds, useGetQuestion } from 'client/api'

const RandomQuestionPage = () => {
  const { t } = useTranslation()

  const { randomQuestionIndex, setRandomQuestionIndex } = useAppContext()

  const {
    data: randomIdsData,
    refetch: fetchRandomIds,
    isLoading: isLoadingRandomIds,
    isFetching: isFetchingRandomIds,
  } = useGetRandomQuestionsIds({
    onSuccess: data => {
      if (data.data.length) {
        setRandomQuestionIndex(0)
      }
    },
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  useEffect(() => {
    setRandomQuestionIndex(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (
      randomQuestionIndex === null ||
      randomQuestionIndex > randomIdsData?.data.length - 1
    ) {
      fetchRandomIds()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [randomQuestionIndex])

  const questionId =
    randomQuestionIndex !== null ? randomIdsData?.data[randomQuestionIndex] : null

  const isGettingIds = isLoadingRandomIds || isFetchingRandomIds

  const {
    data: getQuestionData,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
    refetch: fetchQuestion,
  } = useGetQuestion({ questionId })

  const isGettingQuestion = isLoadingQuestion || isFetchingQuestion

  const question = getQuestionData?.data?.[0] || null

  useEffect(() => {
    if (questionId) {
      fetchQuestion()
    }
  }, [fetchQuestion, questionId])

  const onNextBtnClick = useCallback(() => {
    if (!isGettingQuestion) {
      setRandomQuestionIndex(randomQuestionIndex + 1)
    }
  }, [setRandomQuestionIndex, isGettingQuestion, randomQuestionIndex])

  return (
    <AppSegment
      maxWidth="medium"
      centered
      headerProps={{
        text: t('randomQuestionPage.header'),
        iconProps: { name: 'RANDOM' },
        marginBottom: 'xsmall',
        rightSlot: (
          <QuestionContextMenu
            question={question}
            isDisabled={isGettingIds || isGettingQuestion || !question}
            pointing="top right"
          />
        ),
      }}
    >
      <AppButton
        data-testid="question-nav-next"
        id="question-nav-next"
        variant="outlined"
        text={t('common.buttons.next')}
        position="right"
        iconName="CHEVRON_RIGHT"
        iconPosition="right"
        onClick={onNextBtnClick}
        loading={isGettingQuestion}
      />
      <AppDivider size="small" />
      {(isGettingIds || questionId) && (
        <Question question={question} refetchQuestion={fetchQuestion} />
      )}
      {randomIdsData && randomIdsData.data.length === 0 && !isGettingIds && (
        <>
          <AppDivider size="small" />
          <AppParagraph
            text={t('common.info.nothingToDisplay')}
            centered
            marginBottom="xsmall"
          />
          <AppButton
            text={t('common.buttons.refresh')}
            onClick={fetchRandomIds}
            position="center"
            loading={isGettingIds}
          />
        </>
      )}
    </AppSegment>
  )
}

export default RandomQuestionPage
