import React from 'react'
import { Switch, FormControlLabel } from '@material-ui/core'
import { T_AtomProps } from 'utils/index'

export default ({ label, input, ...custom }: T_AtomProps) => (
  <FormControlLabel
    control={<Switch color="default" checked={Boolean(input.value)} />}
    label={input.value ? label[1] : label[0]}
    labelPlacement="start"
    {...input}
    {...custom}
  />
)
