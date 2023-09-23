import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Button, Segment, Divider } from 'client/semantic-imports'
import { DEFAULT_THEME } from 'client/utils'
import { QuestionModal } from 'client/components'
import { SectionContainer } from 'client/ui-building-blocks'
import { useCreateQuestion } from 'client/api'
import { useAppContext, useModalDialogContext, usePage } from 'client/hooks'
import { getAssetUrl, getLocalLastUserConfig } from 'client/services'
import { fixScrollPosition } from 'client/helpers'

import {
  displaySnackBar,
  getCreateQuestionInitialValues,
  isAccountFull,
  getAccountStatus,
} from 'client/services'

import NewQuestionForm from './NewQuestionForm/new-question-form'
import QuestionPreview from './QuestionPreview/question-preview'

import globalStyles from 'client/styles/globals.module.scss'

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

  const handleCreateQuestion = async () => {
    if (isAccountFull(accountStatus)) {
      const values = form.getValues()
      return createQuestion(values)
        .then(data => {
          form.reset()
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
      form.handleSubmit(callback)()
    } else {
      callback()
    }
  }

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <>
      <SectionContainer
        iconName="write"
        title={t('createQuestionPage.header')}
        minHeight="100vh"
        noTopSpacing
      >
        <Segment basic padded>
          <img
            src={getAssetUrl(`survey-create-${currentTheme}.png`)}
            alt="Create new poll"
            width="87px"
            height="95px"
          />
          <Button
            floated="right"
            className={globalStyles.tertiaryBtn}
            content={
              displayPreview ? t('common.buttons.edit') : t('common.buttons.preview')
            }
            onClick={onTogglePreview}
          />
        </Segment>
        <Divider section />
        <Divider section hidden />
        {displayPreview ? (
          <QuestionPreview formValues={form.getValues()} />
        ) : (
          <NewQuestionForm
            form={form}
            onSubmit={() => {
              handleCreateQuestion()
            }}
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
