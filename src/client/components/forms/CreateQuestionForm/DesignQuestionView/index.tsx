import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import {
  QUESTION_INPUT_MIN_LENGTH,
  QUESTION_INPUT_MAX_LENGTH,
  MIN_NUM_OF_ANSWERS,
} from 'shared/utils/index'

import { TNewQuestionFormValues, TFormProps } from 'utils/index'
import { FormLayout, TextAvatar, TextInput } from 'client/components/index'
import dict from 'client/components/dictionary'

import EditableAnswers from './EditableAnswers'
import Options from './Options'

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
    formValues,
  } = props

  const onResetButtonClick = () => {
    setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
    initialize()
  }

  const onPreviewButtonClick = handleSubmit(() => onSyncValidationSuccess())

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <FormLayout
        AvatarComponent={<TextAvatar text="C" bgColor="LIGHT_GREEN" />}
        title={dict.createNewQuestion}
        subheader={dict.youCanAddUpToNumOfAnswers}
        stretch
      >
        <div>
          <TextInput
            name="text"
            label={dict.yourQuestion}
            minLength={QUESTION_INPUT_MIN_LENGTH}
            maxLength={QUESTION_INPUT_MAX_LENGTH}
            allowSpecialChars={true}
          />
          <EditableAnswers
            currentNumOfAnswers={currentNumOfAnswers}
            setCurrentNumOfAnswers={setCurrentNumOfAnswers}
          />
          <Options
            currentNumOfAnswers={currentNumOfAnswers}
            formValues={formValues}
            change={change}
          />
        </div>
        <div>
          <div>
            <ButtonGroup variant="contained" color="secondary">
              <Button onClick={onResetButtonClick}>{dict.resetForm}</Button>
              <Button onClick={onPreviewButtonClick}>{dict.questionPreview}</Button>
            </ButtonGroup>
          </div>
        </div>
      </FormLayout>
    </div>
  )
}

export default DesignQuestionView
