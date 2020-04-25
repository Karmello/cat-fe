import React from 'react'
import { Field } from 'redux-form'
import values from 'lodash/values'
import { FormControl } from '@material-ui/core'

import { T_QuestionModel } from 'utils/index'
import { CheckboxAtom, RadioGroupAtom } from './../../atoms/index'

type T_Props = {
  inputData: T_QuestionModel
}

const SelectableAnswers = ({ inputData }: T_Props) => {
  const answers = values(inputData.answers)
  if (inputData.options.multipleChoice) {
    return (
      <FormControl>
        {answers.map((answer, i) => (
          <Field name={`answer${i + 1}`} component={CheckboxAtom} label={answer.text} key={i} />
        ))}
      </FormControl>
    )
  } else {
    return <Field name="answer" component={RadioGroupAtom} items={answers} />
  }
}

export default SelectableAnswers
