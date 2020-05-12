import React, { useState } from 'react'
import { Field } from 'redux-form'
import { KeyboardDatePicker } from '@material-ui/pickers'

const DateInput = ({ placeholder }) => {
  //
  const [selectedDate, handleDateChange] = useState(null)

  return (
    <Field
      name="dateOfBirth"
      component={() => (
        <KeyboardDatePicker
          autoOk
          clearable
          orientation="landscape"
          inputVariant="outlined"
          value={selectedDate}
          placeholder={placeholder}
          maxDate={new Date()}
          onChange={(date: any) => {
            if (date._isValid) {
              console.log(date.toString())
            }
            handleDateChange(date)
          }}
          format="DD / MM / YYYY"
        />
      )}
    />
  )
}

export default DateInput
