import React, { useEffect, useState } from 'react'
import { Field } from 'redux-form'
import { KeyboardDatePicker } from '@material-ui/pickers'

import { checkPresence } from 'client/validation/index'

const format = 'DD-MM-YYYY'

const InnerComponent = ({ label, input, meta: { touched, invalid, error }, ...custom }) => {
  //
  const [value, setValue] = useState(null)

  useEffect(() => {
    if (!input.value) setValue(null)
  }, [input.value])

  return (
    <KeyboardDatePicker
      autoOk
      clearable
      disableFuture
      orientation="landscape"
      inputVariant="outlined"
      autoComplete="off"
      name={input.name}
      label={label}
      value={value}
      placeholder={format}
      format={format}
      error={touched && Boolean(error)}
      helperText={touched && error}
      maxDate={new Date()}
      onChange={(date: any) => {
        setTimeout(() => {
          setValue(date)
          custom.change(
            input.name,
            date ? (date.isValid() ? date.format(format) : date._locale._invalidDate) : ''
          )
        })
      }}
    />
  )
}

const DateInput = ({ name, label, change }) => (
  <Field
    name={name}
    label={label}
    validate={[checkPresence]}
    component={InnerComponent}
    change={change}
  />
)

export default DateInput
