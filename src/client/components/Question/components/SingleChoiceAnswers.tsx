import React, { useState } from 'react'
import { FormControlLabel, RadioGroup, Radio } from '@material-ui/core'

import { T_CreateQuestionFormValues } from 'utils/index'

type T_Props = {
  formValues: T_CreateQuestionFormValues
  currentNumOfAnswers: number
}

const SingleChoiceAnswers = ({ formValues, currentNumOfAnswers }: T_Props) => {
  //
  const { answers } = formValues
  const [currentValue, setCurrentValue] = useState('')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentValue((event.target as HTMLInputElement).value)
  }

  return (
    <RadioGroup value={currentValue} onChange={handleChange}>
      {Array.from({ length: currentNumOfAnswers }, (v, i) => i + 1).map(n => (
        <FormControlLabel
          control={<Radio />}
          key={n}
          label={answers[`answer${n}`]}
          value={String(n - 1)}
        />
      ))}
    </RadioGroup>
  )
}

export default SingleChoiceAnswers
