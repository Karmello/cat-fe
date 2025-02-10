import { useEffect, useCallback, useMemo } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import {
  AppButton,
  AppDivider,
  AppForm,
  AppGroup,
  AppParagraph,
  AppSegment,
} from 'client/ui-building-blocks'

import { Question, QuestionCategorySelect } from 'client/components'
import { QuestionContextMenu } from 'client/components/Question'
import { displaySnackBar } from 'client/services'
import { useAppContext, useModalDialogContext, useQuestion } from 'client/hooks'
import { useGetRandomQuestionsIds } from 'client/api'

const RandomQuestionPage = () => {
  const { t } = useTranslation()

  const { randomQuestionIndex, setRandomQuestionIndex, isSubmitQuestionFormDirty } =
    useAppContext()

  const { toggleSubmitQuestionModal } = useModalDialogContext()

  const form = useForm()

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
  }, [])

  useEffect(() => {
    if (
      randomQuestionIndex === null ||
      randomQuestionIndex > randomIdsData?.data.length - 1
    ) {
      fetchRandomIds()
    }
  }, [randomQuestionIndex])

  const questionId =
    randomQuestionIndex !== null ? randomIdsData?.data[randomQuestionIndex] : null

  const isGettingIds = isLoadingRandomIds || isFetchingRandomIds

  const {
    question,
    isQuestionBeingFetched,
    isQuestionBeingSubmitted,
    handleQuestionSubmission,
  } = useQuestion(questionId)

  const onNextBtnClick = useCallback(() => {
    if (!isSubmitQuestionFormDirty) {
      setRandomQuestionIndex(randomQuestionIndex + 1)
    } else {
      toggleSubmitQuestionModal(true)
    }
  }, [isSubmitQuestionFormDirty, randomQuestionIndex])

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
            isDisabled={
              isGettingIds || isQuestionBeingFetched || isQuestionBeingSubmitted
            }
            pointing="top right"
          />
        ),
      }}
    >
      <FormProvider {...form}>
        <AppGroup position="spaceBetween">
          <QuestionCategorySelect />
          <AppButton
            data-testid="question-nav-next"
            id="question-nav-next"
            variant="outlined"
            text={t('common.buttons.next')}
            iconName="CHEVRON_RIGHT"
            iconPosition="right"
            onClick={onNextBtnClick}
            disabled={isGettingIds || isQuestionBeingSubmitted}
            loading={isQuestionBeingFetched}
          />
        </AppGroup>
      </FormProvider>
      <AppDivider size="small" />
      {renderQuestion}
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
