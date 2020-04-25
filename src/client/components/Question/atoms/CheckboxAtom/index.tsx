import React from 'react'
import { FormControlLabel, Checkbox } from '@material-ui/core'
import { TAtomProps } from 'utils/index'

export default ({ label, input, ...custom }: TAtomProps) => (
  <FormControlLabel
    label={label}
    value={input.value}
    control={<Checkbox color="primary" />}
    {...input}
    {...custom}
  />
)
