import React from 'react'
import { Field } from 'redux-form'

import { TextField } from 'client/components/atoms/index'

type TProps = {
  name: string
  label: string
  min: number
  max: number
  disabled?: boolean
}

const NumberInput = ({ name, label, min, max, disabled }: TProps) => (
  <Field
    type="number"
    style={{ width: '160px' }}
    name={name}
    label={label}
    fullWidth={false}
    disabled={disabled}
    component={TextField}
    InputProps={{ inputProps: { min, max } }}
  />
)

export default NumberInput
