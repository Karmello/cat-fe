import React from 'react'
import { Field, InjectedFormProps } from 'redux-form'

import { QUESTION_MAX_LENGTH } from 'utils/index'
import { renderTextField, renderSwitch } from './../helpers/render'
import { checkPresence, checkMaxLength } from './../helpers/validation'
import { onResetButtonClick, onPreviewButtonClick } from './../helpers/onHandlers'
import dict from './../dictionary'
import FormLayout from './FormLayout'

const checkQuestionkMaxLength = checkMaxLength(QUESTION_MAX_LENGTH)

type T_Props = {
  currentNumOfAnswers: number
  setCurrentNumOfAnswers: (newNumOfAnswers: number) => void
  onValidationSuccess: () => void
}

const Form = (props: InjectedFormProps & T_Props) => {
  //
  const {
    reset,
    handleSubmit,
    pristine,
    submitting,
    onValidationSuccess,
    currentNumOfAnswers,
    setCurrentNumOfAnswers,
  } = props
  return (
    <FormLayout
      currentNumOfAnswers={currentNumOfAnswers}
      setCurrentNumOfAnswers={setCurrentNumOfAnswers}
      onResetButtonClick={onResetButtonClick(setCurrentNumOfAnswers, reset)}
      onPreviewButtonClick={onPreviewButtonClick(handleSubmit, onValidationSuccess)}
      disableResetButton={pristine || submitting}
    >
      <form>
        <div>
          <Field
            name="question"
            component={renderTextField}
            label={dict.question.label}
            validate={[checkPresence, checkQuestionkMaxLength]}
          />
        </div>
        <div>
          {Array.from({ length: currentNumOfAnswers }, (v, i) => i + 1).map(n => (
            <Field
              name={`answers.answer${n}`}
              component={renderTextField}
              label={`${dict.answers.label} ${n}`}
              margin="dense"
              key={n}
              validate={[checkPresence]}
            />
          ))}
        </div>
        <div>
          <Field
            name="options.multipleChoice"
            component={renderSwitch}
            label={[dict.options.choiceMode.single, dict.options.choiceMode.multiple]}
          ></Field>
        </div>
      </form>
    </FormLayout>
  )
}

export default Form
