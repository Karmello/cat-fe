import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Button, Divider } from 'client/semantic-imports'
import { QuestionModal } from 'client/components'
import { SectionContainer } from 'client/ui-building-blocks'
import { useCreateQuestion } from 'client/api'
import { useAppContext, useModalDialogContext, usePage } from 'client/hooks'
import { fixScrollPosition } from 'client/helpers'

import {
  displaySnackBar,
  getCreateQuestionInitialValues,
  isAccountFull,
  getAccountStatus,
} from 'client/services'

import TopSection from './TopSection/top-section'
import NewQuestionForm from './NewQuestionForm/new-question-form'
import QuestionPreview from './QuestionPreview/question-preview'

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

  const defaultValues = getCreateQuestionInitialValues()

  const form = useForm({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues,
  })

  const { handleSubmit, reset, getValues } = form

  const handleCreateQuestion = async () => {
    if (isAccountFull(accountStatus)) {
      const values = getValues()
      return createQuestion(values)
        .then(data => {
          reset()
          window.scrollTo(0, 0)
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

  return (
    <>
      <SectionContainer
        iconName="write"
        title={t('createQuestionPage.header')}
        minHeight="100vh"
        noTopSpacing
      >
        <TopSection />
        <Divider section />
        <Divider hidden />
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
        {displayPreview ? (
          <QuestionPreview formValues={getValues()} />
        ) : (
          <NewQuestionForm
            form={form}
            onSubmit={handleCreateQuestion}
            isCreatingQuestion={isCreatingQuestion}
          />
        )}
      </SectionContainer>
      {showQuestionModal && (
        <QuestionModal questionId={questionData?.question._id.toString()} />
      )}
    </>
  )
}

export default CreateQuestionPage
