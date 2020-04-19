import React from 'react'

import { TextField, Switch, FormControlLabel, Radio, RadioGroup, Checkbox } from '@material-ui/core'

type T_Args = {
  label?: string | []
  input?: {
    value: any
  }
  meta?: {
    touched: boolean
    invalid: boolean
    error: any
  }
  items?: {}
}

export const renderTextField = ({
  label,
  input,
  meta: { touched, invalid, error },
  ...custom
}: T_Args) => (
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

export const renderSwitch = ({ label, input, ...custom }: T_Args) => (
  <FormControlLabel
    control={<Switch color="default" checked={Boolean(input.value)} />}
    label={input.value ? label[1] : label[0]}
    labelPlacement="start"
    {...input}
    {...custom}
  />
)

export const renderRadioGroup = ({ input, ...custom }: T_Args) => {
  const keys = Object.keys(custom.items)
  return (
    <RadioGroup {...input} {...custom}>
      {Array.from({ length: keys.length }, (v, i) => i).map(i => (
        <FormControlLabel
          key={i}
          value={String(i)}
          control={<Radio />}
          label={custom.items[keys[i]]}
        />
      ))}
    </RadioGroup>
  )
}

export const renderCheckbox = ({ label, input, ...custom }: T_Args) => (
  <FormControlLabel
    label={label}
    value={input.value}
    control={<Checkbox />}
    {...input}
    {...custom}
  />
)
