import React from 'react'
import { FormControlLabel, RadioGroup, Radio } from '@material-ui/core'

import { T_NewQuestionFormValues } from 'utils/index'

type T_Props = {
  formValues: T_NewQuestionFormValues
  currentNumOfAnswers: number
}

const SingleChoiceAnswers = ({ formValues, currentNumOfAnswers }: T_Props) => {
  //
  const { answers } = formValues

  return (
    <RadioGroup value={''}>
      {Array.from({ length: currentNumOfAnswers }, (v, i) => i + 1).map(n => (
        <FormControlLabel control={<Radio />} key={n} label={answers[`answer${n}`]} />
      ))}
    </RadioGroup>
  )
}

export default SingleChoiceAnswers
