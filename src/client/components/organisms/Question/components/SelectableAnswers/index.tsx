import React from 'react'
import { Field } from 'redux-form'
import { FormControl } from '@material-ui/core'

import { IQuestion } from 'shared/utils/index'
import { TExistingQuestionFormValues, TFormProps } from 'utils/index'
import { Checkbox, RadioGroup } from 'client/components/atoms/index'

type TProps = {
  disabled?: boolean
  inputData: IQuestion
  formValues: TExistingQuestionFormValues
}

const SelectableAnswers = ({ inputData, disabled, formValues, change }: TProps & TFormProps) => {
  //
  if (inputData.options.multipleChoice) {
    return (
      <FormControl disabled={disabled}>
        {inputData.answers.map((answer, i) => (
          <Field
            key={i}
            name={`answers[${i}].selected`}
            label={answer.text}
            component={Checkbox}
            input={{
              onChange: (e, value) => {
                const numOfSelected = formValues.answers.filter(item => item.selected).length
                change(
                  `answers[${i}].selected`,
                  numOfSelected < inputData.options.maxSelectable ? value : false
                )
              },
            }}
            checked={formValues.answers[i] ? formValues.answers[i].selected : false}
          />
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
