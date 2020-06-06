import React from 'react'
import { Field } from 'redux-form'

import { TextField } from 'client/components/atoms/index'
import { checkPresence } from 'client/validation/index'

type TProps = {
  name: string
  label: string
  min: number
  max: number
  disabled?: boolean
}

const NumberInput = ({ name, label, min, max, disabled }: TProps) => (
  <Field
    style={{ width: '160px' }}
    type="number"
    name={name}
    label={label}
    fullWidth={false}
    disabled={disabled}
    component={TextField}
    inputProps={{ min, max, style: { textAlign: 'center' } }}
    validate={[checkPresence]}
  />
)

export default NumberInput
