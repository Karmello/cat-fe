import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { QUESTION_FORM_INPUT_MAX_LENGTH } from 'shared/utils/index'
import { TNewQuestionFormValues, TFormProps } from 'utils/index'
import { CardLayout, QuestionAvatar, TextInput } from 'client/components/index'
import { EditableAnswers, Options } from './../../components/index'
import initialValues from './../../variants/NewQuestion/initialValues'
import dict from './../../dictionary'
import useGlobalStyles from 'client/styles'

type TProps = {
  onValidationSuccess: () => void
  currentNumOfAnswers: number
  setCurrentNumOfAnswers: (newNumOfAnswers: number) => void
  formValues: TNewQuestionFormValues
}

const DesignQuestionView = (props: TProps & TFormProps) => {
  //
  const {
    currentNumOfAnswers,
    setCurrentNumOfAnswers,
    reset,
    pristine,
    submitting,
    handleSubmit,
    onValidationSuccess,
  } = props

  const onResetButtonClick = () => {
    setCurrentNumOfAnswers(Object.keys(initialValues.answers).length)
    reset()
  }

  const onPreviewButtonClick = handleSubmit(() => onValidationSuccess())

  const globalClasses = useGlobalStyles()

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <CardLayout
        AvatarComponent={<QuestionAvatar />}
        title={dict.header.title.new}
        subheader={dict.header.subheader.desing}
        stretch
      >
        <div>
          <TextInput
            name="text"
            label={dict.question.label}
            maxLength={QUESTION_FORM_INPUT_MAX_LENGTH}
          />
          <EditableAnswers
            currentNumOfAnswers={currentNumOfAnswers}
            setCurrentNumOfAnswers={setCurrentNumOfAnswers}
          />
          <Options />
        </div>
        <div>
          <div className={globalClasses.rightAligned}>
            <ButtonGroup variant="contained" color="secondary">
              <Button onClick={() => !pristine && !submitting && onResetButtonClick()}>
                {dict.actions.reset}
              </Button>
              <Button onClick={onPreviewButtonClick}>{dict.actions.preview}</Button>
            </ButtonGroup>
          </div>
        </div>
      </CardLayout>
    </div>
  )
}

export default DesignQuestionView
