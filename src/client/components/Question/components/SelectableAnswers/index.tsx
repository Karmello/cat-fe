import React from 'react'
import { Field } from 'redux-form'
import { FormControl } from '@material-ui/core'

import { TQuestionModel } from 'utils/index'
import { CheckboxAtom, RadioGroupAtom } from './../../atoms/index'

type TProps = {
  inputData: TQuestionModel
  disabled?: boolean
}

const SelectableAnswers = ({ inputData, disabled }: TProps) => {
  if (inputData.options.multipleChoice) {
    return (
      <FormControl disabled={disabled}>
        {inputData.answers.map((answer, i) => (
          <Field
            name={`answers[${i}].selected`}
            component={CheckboxAtom}
            label={answer.text}
            key={i}
          />
        ))}
      </FormControl>
    )
  } else {
    return (
      <Field
        name="answer"
        component={RadioGroupAtom}
        items={inputData.answers.map(item => item.text)}
        disabled={disabled}
      />
    )
  }
}

export default SelectableAnswers
