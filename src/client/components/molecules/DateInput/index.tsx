import React, { useEffect, useState } from 'react'
import { Field } from 'redux-form'
import { KeyboardDatePicker } from '@material-ui/pickers'

import { checkPresence, checkDate } from 'client/validation/index'
import { DATE_FORMAT_PATTERN } from 'utils/index'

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
      placeholder={DATE_FORMAT_PATTERN}
      format={DATE_FORMAT_PATTERN}
      error={touched && Boolean(error)}
      helperText={touched && error}
      maxDate={custom.maxDate}
      onChange={(date: any) => {
        setTimeout(() => {
          setValue(date)
          custom.change(
            input.name,
            date
              ? date.isValid()
                ? date.format(DATE_FORMAT_PATTERN)
                : date._locale._invalidDate
              : ''
          )
        })
      }}
    />
  )
}

const DateInput = ({ name, label, change, maxDate }) => (
  <Field
    name={name}
    label={label}
    validate={[checkPresence, checkDate(maxDate)]}
    component={InnerComponent}
    change={change}
    maxDate={maxDate}
  />
)

export default DateInput
