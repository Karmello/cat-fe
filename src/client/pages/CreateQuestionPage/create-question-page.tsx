import { useEffect, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { IQuestion, QuestionType } from 'atw-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { SectionContainer } from 'client/ui-building-blocks'
import { Button, Divider } from 'client/semantic-imports'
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
} from 'client/services'

import TopSection from './TopSection/top-section'
import NewQuestionForm from './NewQuestionForm/new-question-form'
import QuestionPreview from './QuestionPreview/question-preview'
import NEW_QUESTION_EXAMPLES from './new-question-examples'

import globalStyles from 'client/styles/globals.module.scss'
import styles from './create-question-page.module.scss'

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

  const { handleSubmit, reset, getValues, watch } = form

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

  return (
    <FormProvider {...form}>
      <div className={styles.containerInner}>
        <SectionContainer
          iconName="write"
          title={t('createQuestionPage.header')}
          minHeight="100vh"
        >
          <div>
            {!displayPreview && (
              <>
                <TopSection />
                <Divider section hidden />
                <Divider />
              </>
            )}
            {!displayPreview && (
              <div className={globalStyles.centered}>
                <Button
                  content={t('common.buttons.example')}
                  onClick={onExampleClick}
                  className={globalStyles.tertiaryBtn}
                />
                <Button
                  content={t('common.buttons.reset')}
                  onClick={onResetBtnClick}
                  className={globalStyles.tertiaryBtn}
                />
                <Button
                  className={globalStyles.primaryBtn}
                  content={t('common.buttons.preview')}
                  onClick={onTogglePreview}
                />
              </div>
            )}
            {displayPreview && (
              <>
                <QuestionPreview formValues={getValues()} />
                <div className={globalStyles.centered}>
                  <Button
                    className={globalStyles.tertiaryBtn}
                    content={t('common.buttons.back')}
                    onClick={onTogglePreview}
                  />
                </div>
              </>
            )}
            {!displayPreview && (
              <>
                <Divider hidden section />
                <Divider hidden section />
                <NewQuestionForm
                  onSubmit={handleCreateQuestion}
                  isCreatingQuestion={isCreatingQuestion}
                />
                <Divider hidden section />
              </>
            )}
          </div>
        </SectionContainer>
      </div>
      {showQuestionModal && (
        <QuestionModal questionId={questionData?.question._id.toString()} />
      )}
    </FormProvider>
  )
}

export default CreateQuestionPage
