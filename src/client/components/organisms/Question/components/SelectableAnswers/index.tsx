import React from 'react'
import { Field } from 'redux-form'
import { FormControl } from '@material-ui/core'

import { IQuestion } from 'shared/utils/index'
import { Checkbox, RadioGroup } from 'client/components/atoms/index'

type TProps = {
  inputData: IQuestion
  disabled?: boolean
}

const SelectableAnswers = ({ inputData, disabled }: TProps) => {
  if (inputData.options.multipleChoice) {
    return (
      <FormControl disabled={disabled}>
        {inputData.answers.map((answer, i) => (
          <Field name={`answers[${i}].selected`} component={Checkbox} label={answer.text} key={i} />
        ))}
      </FormControl>
    )
  } else {
    return (
      <Field
        name="answer"
        component={RadioGroup}
        items={inputData.answers.map(item => item.text)}
        disabled={disabled}
      />
    )
  }
}

export default SelectableAnswers
