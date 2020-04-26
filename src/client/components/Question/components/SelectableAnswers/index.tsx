import React from 'react'
import { Field } from 'redux-form'
import { FormControl } from '@material-ui/core'

import { TQuestionModel } from 'utils/index'
import { CheckboxAtom, RadioGroupAtom } from './../../atoms/index'

type TProps = {
  inputData: TQuestionModel
}

const SelectableAnswers = ({ inputData }: TProps) => {
  if (inputData.options.multipleChoice) {
    return (
      <FormControl>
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
      />
    )
  }
}

export default SelectableAnswers
