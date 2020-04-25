import React from 'react'
import { FormControl } from '@material-ui/core'
import times from 'lodash/times'
import values from 'lodash/values'

import { T_QuestionModel } from 'utils/index'
import { CheckboxAtom, RadioGroupAtom } from './../../atoms/index'

type T_Props = {
  inputData: T_QuestionModel
  currentNumOfAnswers: number
}

const DrySelectableAnswers = ({ inputData, currentNumOfAnswers }: T_Props) => {
  const answers = values(inputData.answers)
  if (inputData.options.multipleChoice) {
    return (
      <FormControl>
        {times(currentNumOfAnswers, Number).map(i => (
          <CheckboxAtom key={i} label={answers[i].text} input={{ value: '' }} />
        ))}
      </FormControl>
    )
  } else {
    return <RadioGroupAtom items={answers.slice(0, currentNumOfAnswers).map(item => item.text)} />
  }
}

export default DrySelectableAnswers
