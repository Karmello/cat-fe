import React, { useEffect, useState } from 'react'
import { KeyboardDatePicker } from '@material-ui/pickers'

const inputFormat = 'DD / MM / YYYY'
const dataFormat = 'DD-MM-YYYY'

const DateInput = ({ name, label, change, formValues }) => {
  //
  const [value, setValue] = useState(null)

  useEffect(() => {
    if (!formValues[name]) setValue(null)
  }, [formValues, name])

  return (
    <KeyboardDatePicker
      autoOk
      clearable
      orientation="landscape"
      inputVariant="outlined"
      helperText={label}
      placeholder={inputFormat}
      format={inputFormat}
      maxDate={new Date()}
      value={value}
      onChange={(date: any) => {
        change(name, date ? date.format(dataFormat) : null)
        setValue(date)
      }}
    />
  )
}

export default DateInput
