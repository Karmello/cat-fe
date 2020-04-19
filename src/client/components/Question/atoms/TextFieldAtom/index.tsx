import React from 'react'
import { TextField } from '@material-ui/core'
import { T_AtomProps } from 'utils/index'

export default ({ label, input, meta: { touched, invalid, error }, ...custom }: T_AtomProps) => (
  <TextField
    label={label}
    error={touched && invalid}
    helperText={touched && error}
    autoComplete="off"
    fullWidth
    {...input}
    {...custom}
  />
)
