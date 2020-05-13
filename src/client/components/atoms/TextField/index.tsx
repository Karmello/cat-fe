import React from 'react'
import { TextField } from '@material-ui/core'
import { TAtomProps } from 'utils/index'

export default ({ label, input, meta: { touched, invalid, error }, ...custom }: TAtomProps) => (
  <TextField
    label={label}
    error={touched && invalid}
    helperText={touched && error}
    fullWidth
    autoComplete="new-password"
    {...input}
    {...custom}
  />
)
