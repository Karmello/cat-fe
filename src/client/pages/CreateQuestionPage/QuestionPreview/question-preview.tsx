import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'
import values from 'lodash/values'

import { IQuestion } from 'cat-shared/utils'
import { AppButton, AppDivider, AppGroup } from 'client/ui-building-blocks'
import { useAppContext } from 'client/hooks'
import { fixScrollPosition } from 'client/helpers'

import TitleBox from 'client/components/Question/TitleBox/title-box'
import SubmitForm from 'client/components/Question/SubmitForm/submit-form'

import { Screen } from '../create-question-page'

type Props = {
  isCreatingQuestion: boolean
  setActiveScreen: (screen: Screen) => void
  onSubmit: () => void
}

const QuestionPreview = ({ isCreatingQuestion, setActiveScreen, onSubmit }: Props) => {
  const { t } = useTranslation()

  const { authUser } = useAppContext()
  const { getValues } = useFormContext()

  const { type, category, text, options, correctOptions } = getValues()

  const question = {
    type,
    creatorId: authUser?._id,
    createdAt: Date.now(),
    category,
    text,
    options: values(options).filter(o => o),
    correctOptions,
  } as IQuestion

  const onBackClick = () => {
    setActiveScreen('FORM_2')
    fixScrollPosition(false)
  }

  const onCreateClick = () => {
    return onSubmit()
  }

  return (
    <>
      <TitleBox question={question} questionsData={{ count: 1, data: [question] }} />
      <AppDivider size="large" />
      <SubmitForm
        question={question}
        isFetchingQuestion={false}
        isCreatingAnswer={false}
        onSubmit={null}
        isSubmitting={false}
        previewMode
      />
      <AppDivider size="large" />
      <AppGroup
        size="small"
        position="right"
        fullWidth="mobile"
        alignment="verticalMobile"
      >
        <AppButton
          variant="outlined"
          type="reset"
          text={t('common.buttons.back')}
          textPosition="left"
          iconName="prev"
          onClick={onBackClick}
          position="center"
        />
        <AppButton
          variant="success"
          loading={isCreatingQuestion}
          text={t('common.buttons.create')}
          onClick={onCreateClick}
        />
      </AppGroup>
    </>
  )
}

export default QuestionPreview
