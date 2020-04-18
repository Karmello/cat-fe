import React, { useState } from 'react'
import { FormGroup, FormControlLabel, Checkbox } from '@material-ui/core'

import { T_CreateQuestionFormValues } from 'utils/index'

type T_Props = {
  formValues: T_CreateQuestionFormValues
  currentNumOfAnswers: number
}

const MultipleChoiceAnswers = ({ formValues, currentNumOfAnswers }: T_Props) => {
  //
  const { answers } = formValues
  const initialValues = Array.from({ length: currentNumOfAnswers }, () => false)
  const [currentValues, setCurrentValues] = useState(initialValues)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValues = [...currentValues]
    newValues[event.target.name] = event.target.checked
    setCurrentValues(newValues)
  }

  return (
    <FormGroup>
      {Array.from({ length: currentNumOfAnswers }, (v, i) => i).map(i => {
        const n = i + 1
        return (
          <FormControlLabel
            control={
              <Checkbox checked={currentValues[i]} name={String(i)} onChange={handleChange} />
            }
            key={n}
            label={answers[`answer${n}`]}
          />
        )
      })}
    </FormGroup>
  )
}

export default MultipleChoiceAnswers
