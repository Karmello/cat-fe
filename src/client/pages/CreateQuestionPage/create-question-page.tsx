import { useEffect, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { CreateQuestionFormValues } from 'client/utils'
import { Button, Divider, Header } from 'client/semantic-imports'
import { QuestionModal } from 'client/components'
import { SectionContainer } from 'client/ui-building-blocks'
import { useCreateQuestion } from 'client/api'
import { useAppContext, useModalDialogContext, usePage } from 'client/hooks'

import {
  displaySnackBar,
  getCreateQuestionInitialValues,
  isAccountFull,
  getAccountStatus,
} from 'client/services'

import TopSection from './TopSection/top-section'
import ExampleQuestionPopulator from './ExampleQuestionPopulator/example-question-populator'
import NewQuestionForm from './NewQuestionForm/new-question-form'
import QuestionPreview from './QuestionPreview/question-preview'

import globalStyles from 'client/styles/globals.module.scss'
import styles from './create-question-page.module.scss'
import { QuestionType } from 'atw-shared/utils'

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

  const defaultValues = getCreateQuestionInitialValues(QuestionType.Ranking)

  const form = useForm<CreateQuestionFormValues>({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues,
  })

  const { handleSubmit, reset, getValues, watch } = form

  useEffect(() => {
    const subscription = watch(({ type }, { name }) => {
      if (name === 'type') {
        reset(getCreateQuestionInitialValues(type))
      }
    })
    return () => subscription.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleCreateQuestion = async () => {
    if (isAccountFull(accountStatus)) {
      const values = getValues()
      return createQuestion(values)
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
    }
    if (!displayPreview) {
      handleSubmit(callback)()
    } else {
      callback()
    }
  }

  return (
    <FormProvider {...form}>
      <SectionContainer
        iconName="write"
        title={t('createQuestionPage.header')}
        minHeight="100vh"
      >
        <div className={styles.containerInner}>
          {!displayPreview && (
            <>
              <TopSection />
              <Divider hidden section />
              <Divider hidden section />
              <Header as="h4" content="Examples" dividing className={globalStyles.text} />
              <ExampleQuestionPopulator form={form} />
              <Divider section hidden />
              <Divider />
            </>
          )}
          <div className={styles.previewBtnContainer}>
            <Button
              floated="right"
              className={globalStyles.tertiaryBtn}
              content={
                displayPreview ? t('common.buttons.edit') : t('common.buttons.preview')
              }
              onClick={onTogglePreview}
            />
          </div>
          <Divider section hidden clearing />
          <Divider hidden section />
          {displayPreview ? (
            <QuestionPreview formValues={getValues()} />
          ) : (
            <NewQuestionForm
              onSubmit={handleCreateQuestion}
              isCreatingQuestion={isCreatingQuestion}
            />
          )}
        </div>
      </SectionContainer>
      {showQuestionModal && (
        <QuestionModal questionId={questionData?.question._id.toString()} />
      )}
    </FormProvider>
  )
}

export default CreateQuestionPage
