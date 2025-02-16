import { useEffect, useCallback, ChangeEvent, useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { FormProvider, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import {
  AppButton,
  AppDivider,
  AppSegment,
  AppFlexContainer,
  AppFlexItem,
  AppProgressBar,
} from 'client/ui-building-blocks'

import {
  useAppContext,
  useModalDialogContext,
  usePageStateContext,
  useQuestion,
} from 'client/hooks'

import { ApiUrlPath } from 'cat-shared/utils'
import { useGetRandomQuestion } from 'client/api'
import { Question, QuestionCategorySelect } from 'client/components'
import { QuestionContextMenu } from 'client/components/Question'
import { type TGetRandomQuestionData } from 'client/api/useGetRandomQuestion/use-get-random-question'

import { RandomizerSummary } from './RandomizerSummary/randomizer-summary'

const RandomQuestionPage = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()

  const { isSubmitQuestionFormDirty, randomizerCategory, setRandomizerCategory } =
    usePageStateContext()

  const { authUser } = useAppContext()
  const { toggleSubmitQuestionModal } = useModalDialogContext()

  const form = useForm({
    defaultValues: {
      category: randomizerCategory,
    },
  })

  const {
    data: randomQuestionData,
    refetch: fetchRandomQuestion,
    isLoading: isRandomQuestionLoading,
    isFetching: isRandomQuestionFetching,
  } = useGetRandomQuestion(randomizerCategory)

  useEffect(() => {
    fetchRandomQuestion()
  }, [])

  const randomQuestion = randomQuestionData?.data?.[0] || null

  const { data, isQuestionBeingSubmitted, handleQuestionSubmission } = useQuestion(
    randomQuestion?._id.toString(),
    true
  )

  const onCategoryChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setRandomizerCategory(e.target.value)
    setTimeout(() => {
      fetchRandomQuestion().then(() => {
        setTimeout(() => {
          document.getElementById('randomizer-question-header')?.click()
        }, 350)
      })
    })
  }, [])

  const isRandomQuestionBeingFetched = isRandomQuestionLoading || isRandomQuestionFetching

  const onNextBtnClick = useCallback(() => {
    if (isRandomQuestionBeingFetched) {
      return
    }
    if (!isSubmitQuestionFormDirty) {
      fetchRandomQuestion().then(() => {
        document.getElementById('randomizer-question-header')?.click()
      })
    } else {
      toggleSubmitQuestionModal(true)
    }
  }, [isRandomQuestionBeingFetched, isSubmitQuestionFormDirty])

  const count = randomQuestionData?.count || null
  const question = data?.data?.[0] || null

  const answeringDone = count?.total && !count?.notAnsweredTotal

  const renderQuestion = useMemo(() => {
    return (
      <Question
        question={question || randomQuestion}
        isBeingFetched={isRandomQuestionBeingFetched}
        isBeingSubmitted={isQuestionBeingSubmitted}
        handleQuestionSubmission={formValues => {
          handleQuestionSubmission(formValues).then(() => {
            document.getElementById('randomizer-question-header')?.click()
            queryClient.setQueryData(
              [ApiUrlPath.GetRandomQuestion, randomizerCategory],
              (currentData: TGetRandomQuestionData) => {
                if (!currentData) return undefined
                return {
                  ...currentData,
                  count: {
                    ...currentData.count,
                    notAnsweredTotal: currentData.count.notAnsweredTotal - 1,
                  },
                }
              }
            )
          })
        }}
      />
    )
  }, [
    question,
    randomQuestion,
    isRandomQuestionBeingFetched,
    isQuestionBeingSubmitted,
    randomizerCategory,
  ])

  return (
    <AppSegment
      maxWidth="medium"
      centered
      headerProps={{
        text: t('randomQuestionPage.header'),
        iconProps: { name: 'RANDOM' },
        marginBottom: 'xsmall',
      }}
    >
      <FormProvider {...form}>
        <AppFlexContainer verticalOnMobile>
          <AppFlexItem minWidth="225px">
            <QuestionCategorySelect
              includeAnyCategory
              isDisabled={isRandomQuestionBeingFetched || isQuestionBeingSubmitted}
              onChange={onCategoryChange}
            />
          </AppFlexItem>
        </AppFlexContainer>
      </FormProvider>
      <AppDivider size="small" />
      <AppProgressBar
        total={count?.total}
        value={count ? count.total - count.notAnsweredTotal : 0}
        label="Answered / Total"
        loading={!randomQuestionData}
      />
      {answeringDone ? (
        <>
          <AppDivider />
          <RandomizerSummary
            userId={authUser._id.toString()}
            categoryId={form.getValues().category}
          />
        </>
      ) : null}
      {!answeringDone || (!isRandomQuestionBeingFetched && randomQuestion) ? (
        <>
          <AppDivider size="large" />
          <AppSegment
            headerProps={{
              id: 'randomizer-question-header',
              text: t('question.header'),
              iconProps: { name: 'QUESTION_CIRCLE' },
              marginBottom: 'xsmall',
              rightSlot: (
                <QuestionContextMenu
                  question={randomQuestion}
                  isDisabled={isRandomQuestionBeingFetched || isQuestionBeingSubmitted}
                  pointing="top right"
                />
              ),
            }}
          >
            <AppFlexContainer verticalOnMobile justifyContent="flex-end">
              <AppFlexItem>
                <AppButton
                  data-testid="question-nav-next"
                  id="question-nav-next"
                  variant="outlined"
                  text={t('common.buttons.nextQuestion')}
                  iconName="CHEVRON_RIGHT"
                  iconPosition="right"
                  onClick={onNextBtnClick}
                  loading={isRandomQuestionBeingFetched}
                  disabled={isQuestionBeingSubmitted || answeringDone}
                  fullWidth
                />
                <AppDivider size="xxsmall" />
              </AppFlexItem>
            </AppFlexContainer>
            {renderQuestion}
          </AppSegment>
        </>
      ) : null}
    </AppSegment>
  )
}

export default RandomQuestionPage
