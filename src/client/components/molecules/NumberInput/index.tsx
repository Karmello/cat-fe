import React from 'react'
import { Field } from 'redux-form'

import { TextField } from 'client/components/atoms/index'
import { checkPresence, checkNumber } from 'client/validation/index'

type TProps = {
  name: string
  label: string
  min: number
  max: number
  disabled?: boolean
}

const NumberInput = ({ name, label, min, max, disabled }: TProps) => {
  //
  const validate = [checkPresence]
  if (!disabled) validate.push(checkNumber(min, max))

  return (
    <Field
      style={{ width: '160px' }}
      type="number"
      name={name}
      label={label}
      fullWidth={false}
      disabled={disabled}
      component={TextField}
      inputProps={{ min, max, style: { textAlign: 'center' } }}
      validate={validate}
    />
  )
}

export default NumberInput
