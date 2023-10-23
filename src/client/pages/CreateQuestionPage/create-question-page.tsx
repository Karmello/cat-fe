import { useEffect, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import isEmpty from 'lodash/isEmpty'

import { IQuestion, QuestionType } from 'atw-shared/utils'
import { CreateQuestionFormValues, DEFAULT_THEME } from 'client/utils'
import { QuestionModal } from 'client/components'
import { useCreateQuestion } from 'client/api'
import { useAppContext, useModalDialogContext, usePage } from 'client/hooks'
import { fixScrollPosition } from 'client/helpers'

import {
  displaySnackBar,
  getCreateQuestionInitialValues,
  isAccountFull,
  getAccountStatus,
  createQuestionFormValuesToBody,
  getAssetUrl,
  getLocalLastUserConfig,
} from 'client/services'

import {
  AppButton,
  AppSegment,
  AppButtonGroup,
  AppMessageBox,
  AppImage,
  AppDivider,
} from 'client/ui-building-blocks'

import NewQuestionForm from './NewQuestionForm/new-question-form'
import QuestionPreview from './QuestionPreview/question-preview'
import NEW_QUESTION_EXAMPLES from './new-question-examples'

const CreateQuestionPage = () => {
  const { t } = useTranslation()

  const [displayPreview, setDisplayPreview] = useState<boolean>(false)

  const { navigateTo } = usePage()
  const { showQuestionModal, toggleNoAccessModal } = useModalDialogContext()
  const { authUser } = useAppContext()

  const accountStatus = getAccountStatus(authUser)

  const {
    data: questionData,
    mutateAsync: createQuestion,
    isLoading: isCreatingQuestion,
  } = useCreateQuestion()

  const defaultValues = getCreateQuestionInitialValues(QuestionType.SingleChoice)

  const form = useForm<CreateQuestionFormValues>({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues,
  })

  const {
    handleSubmit,
    reset,
    getValues,
    watch,
    formState: { isDirty, isValid, errors },
  } = form

  console.log({ isDirty, isValid, errors })

  useEffect(() => {
    const subscription = watch(({ type }, { name }) => {
      if (name === 'type') {
        reset(getCreateQuestionInitialValues(type), {
          keepDefaultValues: true,
        })
      }
    })
    return () => subscription.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleCreateQuestion = async () => {
    if (isAccountFull(accountStatus)) {
      const values = getValues()
      const payload = createQuestionFormValuesToBody(values)
      return createQuestion(payload as IQuestion)
        .then(data => {
          reset()
          navigateTo({ path: '/create', query: { _id: data.question._id.toString() } })
          if (data?.msg) {
            displaySnackBar(data.msg)
          }
        })
        .catch(err => {
          if (err?.msg) {
            displaySnackBar(err.msg)
          }
        })
    } else {
      toggleNoAccessModal(true)
    }
  }

  const onTogglePreview = () => {
    const callback = () => {
      setDisplayPreview(!displayPreview)
      fixScrollPosition(false)
    }
    if (!displayPreview) {
      handleSubmit(callback)()
    } else {
      callback()
    }
  }

  const onResetBtnClick = e => {
    e.preventDefault()
    reset()
  }

  const onExampleClick = () => {
    form.reset(NEW_QUESTION_EXAMPLES[form.getValues().type], {
      keepDefaultValues: true,
    })
  }

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <FormProvider {...form}>
      <AppSegment
        headerText={t('createQuestionPage.header')}
        headerIconName="write"
        size="large"
        centered
      >
        {!displayPreview && (
          <>
            <AppMessageBox
              paragraphs={[t('createQuestionPage.message')]}
              size="small"
              imgNode={
                <AppImage
                  src={getAssetUrl(`survey-create-${currentTheme}.png`)}
                  width="90px"
                  height="100px"
                  alt="Create new query"
                />
              }
            />
            <AppDivider size="large" />
            <AppButtonGroup centered>
              <AppButton
                text={t('common.buttons.preview')}
                onClick={onTogglePreview}
                disabled={isCreatingQuestion}
                size="small"
              />
              <AppButton
                variant="secondary"
                text={t('common.buttons.example')}
                onClick={onExampleClick}
                disabled={isCreatingQuestion}
                size="small"
              />
              <AppButton
                variant="tertiary"
                text={t('common.buttons.reset')}
                onClick={onResetBtnClick}
                disabled={isCreatingQuestion || !(isDirty || !isEmpty(errors))}
                size="small"
              />
            </AppButtonGroup>
            <AppDivider size="large" />
          </>
        )}
        {displayPreview && (
          <>
            <QuestionPreview formValues={getValues()} />
            <AppButton
              variant="tertiary"
              text={t('common.buttons.back')}
              onClick={onTogglePreview}
            />
          </>
        )}
        {!displayPreview && (
          <NewQuestionForm
            onSubmit={handleCreateQuestion}
            isCreatingQuestion={isCreatingQuestion}
          />
        )}
      </AppSegment>
      {showQuestionModal && (
        <QuestionModal questionId={questionData?.question._id.toString()} />
      )}
    </FormProvider>
  )
}

export default CreateQuestionPage
