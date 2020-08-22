import React, { useState } from 'react'
import { FormControl } from '@material-ui/core'
import times from 'lodash/times'
import values from 'lodash/values'

import { TCreateQuestionFormValues } from 'utils/index'
import { Checkbox, RadioGroup } from 'client/components/index'

type TProps = {
  inputData: TCreateQuestionFormValues
  currentNumOfAnswers: number
}

const DrySelectableAnswers = ({ inputData, currentNumOfAnswers }: TProps) => {
  //
  const [checked, setChecked] = useState(times(currentNumOfAnswers, () => 0))

  const answers = values(inputData.answers)
  const { multipleChoice, maxSelectable } = inputData.options

  if (multipleChoice) {
    return (
      <FormControl>
        {times(currentNumOfAnswers, Number).map(i => (
          <Checkbox
            key={i}
            label={answers[i].text}
            input={{
              value: '',
              onChange: (e, value) => {
                const newChecked = [...checked]
                newChecked[i] = value
                const numOfSelected = newChecked.reduce(
                  (prevValue, currentValue) => prevValue + currentValue,
                  0
                )
                if (numOfSelected <= maxSelectable) setChecked(newChecked)
              },
            }}
            checked={Boolean(checked[i])}
          />
        ))}
      </FormControl>
    )
  } else {
    return <RadioGroup items={answers.slice(0, currentNumOfAnswers).map(item => item.text)} />
  }
}

export default DrySelectableAnswers
