import React from 'react'
import { TextField, Switch, FormControlLabel } from '@material-ui/core'

export const renderTextField = ({ label, input, meta: { touched, invalid, error }, ...custom }) => (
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

export const renderSwitch = ({ label, input, meta: { touched, invalid, error }, ...custom }) => (
  <FormControlLabel
    control={<Switch color="default" checked={Boolean(input.value)} />}
    label={input.value ? label[1] : label[0]}
    labelPlacement="start"
    {...input}
    {...custom}
  />
)
