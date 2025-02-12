import { useEffect, useCallback, useMemo, ChangeEvent } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import {
  AppButton,
  AppDivider,
  AppParagraph,
  AppSegment,
  AppFlexContainer,
  AppFlexItem,
} from 'client/ui-building-blocks'

import { Question, QuestionCategorySelect } from 'client/components'
import { QuestionContextMenu } from 'client/components/Question'
import { displaySnackBar } from 'client/services'
import { useModalDialogContext, usePageStateContext, useQuestion } from 'client/hooks'
import { useGetRandomQuestionsIds } from 'client/api'

const RandomQuestionPage = () => {
  const { t } = useTranslation()

  const {
    randomQuestionIndex,
    setRandomQuestionIndex,
    isSubmitQuestionFormDirty,
    randomizerCategory,
    setRandomizerCategory,
  } = usePageStateContext()

  const { toggleSubmitQuestionModal } = useModalDialogContext()

  const form = useForm({
    defaultValues: {
      category: randomizerCategory,
    },
  })

  const {
    data: randomIdsData,
    refetch: fetchRandomIds,
    isLoading: isLoadingRandomIds,
    isFetching: isFetchingRandomIds,
  } = useGetRandomQuestionsIds({
    getCategory: () => form.getValues().category,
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
    if (isQuestionBeingFetched) {
      return
    }
    if (!isSubmitQuestionFormDirty) {
      setRandomQuestionIndex(randomQuestionIndex + 1)
    } else {
      toggleSubmitQuestionModal(true)
    }
  }, [isQuestionBeingFetched, isSubmitQuestionFormDirty, randomQuestionIndex])

  const renderQuestion = useMemo(() => {
    if (!isGettingIds && !randomIdsData?.data.length) {
      return null
    }
    return (
      <Question
        question={question}
        isBeingFetched={isQuestionBeingFetched || isGettingIds}
        isBeingSubmitted={isQuestionBeingSubmitted}
        handleQuestionSubmission={handleQuestionSubmission}
      />
    )
  }, [
    question,
    isQuestionBeingFetched,
    isQuestionBeingSubmitted,
    isGettingIds,
    randomIdsData,
  ])

  const renderCategorySelect = useMemo(() => {
    const onCategoryChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (isQuestionBeingFetched) return
      setRandomizerCategory(e.target.value)
      setTimeout(fetchRandomIds)
    }
    return (
      <QuestionCategorySelect
        includeAnyCategory
        isDisabled={isGettingIds || isQuestionBeingSubmitted}
        onChange={onCategoryChange}
      />
    )
  }, [isGettingIds, isQuestionBeingSubmitted])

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
        <AppFlexContainer
          justifyContent="space-between"
          alignItems="flex-end"
          rowGap="30px"
          columnGap="10px"
          verticalOnMobile
        >
          <AppFlexItem minWidth="225px">{renderCategorySelect}</AppFlexItem>
          <AppFlexItem>
            <AppButton
              data-testid="question-nav-next"
              id="question-nav-next"
              variant="outlined"
              position="right"
              text={t('common.buttons.nextQuestion')}
              iconName="CHEVRON_RIGHT"
              iconPosition="right"
              onClick={onNextBtnClick}
              disabled={
                isGettingIds || isQuestionBeingSubmitted || !randomIdsData?.data.length
              }
              loading={isQuestionBeingFetched}
              fullWidth
            />
          </AppFlexItem>
        </AppFlexContainer>
      </FormProvider>
      <AppDivider size="small" />
      {renderQuestion}
      {randomIdsData && randomIdsData.data.length === 0 && !isGettingIds && (
        <>
          <AppDivider size="small" />
          <AppParagraph
            text={t('common.info.noQuestionsFound')}
            centered
            marginBottom="xsmall"
          />
        </>
      )}
    </AppSegment>
  )
}

export default RandomQuestionPage
