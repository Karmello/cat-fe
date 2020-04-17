import React, { useState } from 'react'
import { Field, SubmitHandler } from 'redux-form'

import { MIN_NUM_OF_ANSWERS, QUESTION_MAX_LENGTH, T_NewQuestionFormValues } from 'utils/index'
import { renderTextField, renderSwitch } from './../helpers/render'
import { checkPresence, checkMaxLength } from './../helpers/validation'
import dict from './../dictionary'
import FormLayout from './FormLayout'

const checkQuestionkMaxLength = checkMaxLength(QUESTION_MAX_LENGTH)

type T_Props = {
  reset: () => void
  handleSubmit: SubmitHandler
  pristine: boolean
  submitting: boolean
  onValidationSuccess: () => void
}

const Form = (props: T_Props) => {
  //
  const { reset, handleSubmit, pristine, submitting, onValidationSuccess } = props
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState(MIN_NUM_OF_ANSWERS)

  return (
    <FormLayout
      currentNumOfAnswers={currentNumOfAnswers}
      setCurrentNumOfAnswers={setCurrentNumOfAnswers}
      reset={() => {
        setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
        reset()
      }}
      validateForm={handleSubmit((values: T_NewQuestionFormValues) => onValidationSuccess())}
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
