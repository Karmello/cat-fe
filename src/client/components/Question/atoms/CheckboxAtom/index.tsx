import React from 'react'
import { FormControlLabel, Checkbox } from '@material-ui/core'
import { T_AtomProps } from 'utils/index'

export default ({ label, input, ...custom }: T_AtomProps) => (
  <FormControlLabel
    label={label}
    value={input.value}
    control={<Checkbox color="primary" />}
    {...input}
    {...custom}
  />
)
