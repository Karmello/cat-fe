import React, { useEffect, useState, useCallback } from 'react'
import { Field } from 'redux-form'
import { KeyboardDatePicker } from '@material-ui/pickers'

import { checkPresence, checkDate } from 'client/validation/index'
import { DOB_FORMAT_PATTERN } from 'shared/utils/index'

const InnerComponent = ({ label, input, meta: { touched, error }, ...custom }) => {
  //
  const [value, setValue] = useState(input.value || null)
  useEffect(() => setValue(input.value || null), [input.value])

  return (
    <KeyboardDatePicker
      fullWidth
      KeyboardButtonProps={{ style: { position: 'relative', left: '10px' } }}
      autoOk
      disableFuture
      disabled={custom.disabled}
      orientation="landscape"
      inputVariant="outlined"
      autoComplete="off"
      name={input.name}
      label={label}
      value={value}
      placeholder={DOB_FORMAT_PATTERN}
      format={DOB_FORMAT_PATTERN}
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
                ? date.format(DOB_FORMAT_PATTERN)
                : date._locale._invalidDate
              : ''
          )
        })
      }}
    />
  )
}

type TProps = {
  name: string
  label: string
  change: (fieldName: string, value: any) => void
  maxDate: string
  disabled?: boolean
}

const DateInput = ({ name, label, change, maxDate, disabled }: TProps) => {
  //
  const _checkPastDate = useCallback(checkDate(maxDate), [maxDate])

  return (
    <Field
      name={name}
      label={label}
      validate={[checkPresence, _checkPastDate]}
      component={InnerComponent}
      change={change}
      maxDate={maxDate}
      disabled={disabled}
    />
  )
}

export default DateInput
