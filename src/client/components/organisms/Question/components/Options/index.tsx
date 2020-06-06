import React, { useEffect } from 'react'
import { Grid } from '@material-ui/core'

import { SwitchControl, NumberInput } from 'client/components/index'
import { MIN_NUM_OF_ANSWERS } from 'shared/utils/index'
import dict from './../../dictionary'

const Options = ({ currentNumOfAnswers, formValues, change }) => {
  //
  useEffect(() => {
    if (
      formValues.options.multipleChoice &&
      Number(formValues.options.maxSelectable) > currentNumOfAnswers
    ) {
      change('options.maxSelectable', String(currentNumOfAnswers))
    } else if (currentNumOfAnswers <= MIN_NUM_OF_ANSWERS) {
      change('options.maxSelectable', !formValues.options.multipleChoice ? '1' : '2')
    }
  }, [
    change,
    currentNumOfAnswers,
    formValues.options.multipleChoice,
    formValues.options.maxSelectable,
  ])

  return (
    <Grid container direction="row" alignItems="flex-start" style={{ minHeight: '75px' }}>
      <Grid item style={{ width: '180px' }}>
        <SwitchControl
          labels={[dict.options.choiceMode.single, dict.options.choiceMode.multiple]}
          labelPlacement="end"
          onChange={value => {
            change('options.multipleChoice', value)
            change('options.maxSelectable', value ? String(currentNumOfAnswers) : '1')
          }}
          initialValue={formValues.options.multipleChoice}
        />
      </Grid>
      {formValues.options.multipleChoice && currentNumOfAnswers > MIN_NUM_OF_ANSWERS && (
        <Grid item>
          <NumberInput
            name="options.maxSelectable"
            label={dict.options.maxSelectable}
            min={MIN_NUM_OF_ANSWERS}
            max={currentNumOfAnswers}
          />
        </Grid>
      )}
    </Grid>
  )
}

export default Options
