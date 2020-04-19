import React from 'react'
import { Field } from 'redux-form'
import { FormControl } from '@material-ui/core'

import { T_QuestionModel } from 'utils/index'
import { renderCheckbox, renderRadioGroup } from './../helpers/index'
import dict from './../dictionary'

type T_Props = {
  inputData: T_QuestionModel
}

const SelectableAnswers = ({ inputData }: T_Props) => {
  if (inputData.options.multipleChoice) {
    return (
      <FormControl>
        {Array.from({ length: Object.keys(inputData.answers).length }, (v, i) => i + 1).map(n => (
          <Field
            name={`answer${n}`}
            component={renderCheckbox}
            label={`${dict.answers.label} ${n}`}
            key={n}
          />
        ))}
      </FormControl>
    )
  } else {
    return <Field name="answer" component={renderRadioGroup} items={inputData.answers} />
  }
}

export default SelectableAnswers
