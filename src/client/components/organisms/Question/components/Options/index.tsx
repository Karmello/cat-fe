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
      formValues.options.maxSelectable > String(currentNumOfAnswers)
    ) {
      change('options.maxSelectable', String(currentNumOfAnswers))
    }
  }, [
    change,
    currentNumOfAnswers,
    formValues.options.multipleChoice,
    formValues.options.maxSelectable,
  ])

  return (
    <Grid container direction="row" alignItems="flex-start" style={{ minHeight: '75px' }}>
      <Grid item>
        <SwitchControl
          labels={[dict.options.choiceMode.single, dict.options.choiceMode.multiple]}
          labelPlacement="end"
          onChange={value => {
            change('options.multipleChoice', value)
            change('options.maxSelectable', value ? String(currentNumOfAnswers) : '')
          }}
          initialValue={formValues.options.multipleChoice}
        />
      </Grid>
      <Grid item>
        {formValues.options.multipleChoice && (
          <NumberInput
            name="options.maxSelectable"
            label={dict.options.maxSelectable}
            min={MIN_NUM_OF_ANSWERS}
            max={currentNumOfAnswers}
            disabled={currentNumOfAnswers <= MIN_NUM_OF_ANSWERS}
          />
        )}
      </Grid>
    </Grid>
  )
}

export default Options
