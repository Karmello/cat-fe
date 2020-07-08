import React from 'react'
import { TextField } from '@material-ui/core'
import { TAtomProps } from 'utils/index'

export default ({
  label,
  fullWidth,
  input,
  meta: { touched, invalid, error },
  ...custom
}: TAtomProps) => (
  <TextField
    label={label}
    error={touched && invalid}
    helperText={touched && error}
    fullWidth={fullWidth !== undefined ? fullWidth : true}
    autoComplete="new-password"
    autoCorrect="off"
    spellCheck={false}
    variant="outlined"
    {...input}
    {...custom}
  />
)
