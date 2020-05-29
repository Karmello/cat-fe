import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { QUESTION_INPUT_MIN_LENGTH, QUESTION_INPUT_MAX_LENGTH } from 'shared/utils/index'
import { TNewQuestionFormValues, TFormProps } from 'utils/index'
import { FormLayout, QuestionAvatar, TextInput, SwitchControl } from 'client/components/index'
import { EditableAnswers } from './../../components/index'
import initialValues from './../../variants/NewQuestion/initialValues'
import dict from './../../dictionary'
import useGlobalStyles from 'client/styles'

type TProps = {
  onSyncValidationSuccess: () => void
  currentNumOfAnswers: number
  setCurrentNumOfAnswers: (newNumOfAnswers: number) => void
  formValues: TNewQuestionFormValues
  initialize: () => void
}

const DesignQuestionView = (props: TProps & TFormProps) => {
  //
  const {
    currentNumOfAnswers,
    setCurrentNumOfAnswers,
    initialize,
    handleSubmit,
    onSyncValidationSuccess,
    change,
  } = props

  const onResetButtonClick = () => {
    setCurrentNumOfAnswers(Object.keys(initialValues.answers).length)
    initialize()
  }

  const onPreviewButtonClick = handleSubmit(() => onSyncValidationSuccess())

  const globalClasses = useGlobalStyles()

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <FormLayout
        AvatarComponent={<QuestionAvatar />}
        title={dict.header.title.new}
        subheader={dict.header.subheader.desing}
        stretch
      >
        <div>
          <TextInput
            name="text"
            label={dict.question.label}
            minLength={QUESTION_INPUT_MIN_LENGTH}
            maxLength={QUESTION_INPUT_MAX_LENGTH}
            allowSpecialChars={true}
          />
          <EditableAnswers
            currentNumOfAnswers={currentNumOfAnswers}
            setCurrentNumOfAnswers={setCurrentNumOfAnswers}
          />
          <SwitchControl
            labels={[dict.options.choiceMode.single, dict.options.choiceMode.multiple]}
            labelPlacement="end"
            onChange={value => change('options.multipleChoice', value)}
          />
        </div>
        <div>
          <div className={globalClasses.rightAligned}>
            <ButtonGroup variant="contained" color="secondary">
              <Button onClick={onResetButtonClick}>{dict.actions.reset}</Button>
              <Button onClick={onPreviewButtonClick}>{dict.actions.preview}</Button>
            </ButtonGroup>
          </div>
        </div>
      </FormLayout>
    </div>
  )
}

export default DesignQuestionView
