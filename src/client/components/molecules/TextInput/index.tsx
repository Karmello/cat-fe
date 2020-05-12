import React, { memo } from 'react'
import { Field } from 'redux-form'
import { Typography, Box } from '@material-ui/core'

import { checkPresence, checkMaxLength } from 'client/validation/index'
import { TextField } from 'client/components/atoms/index'

type TProps = {
  name?: string
  label?: string
  text?: string
  maxLength?: number
  type?: string
}

const TextInput = memo(({ name, label, text, maxLength, type }: TProps) => {
  //
  if (name) {
    return (
      <Box mb={3}>
        <Field
          name={name}
          component={TextField}
          label={label}
          validate={[checkPresence, checkMaxLength(maxLength)]}
          type={type}
          autoComplete="new-password"
        />
      </Box>
    )
  } else {
    return (
      <Box mb={5}>
        <Typography variant="h6">
          <i>{text}</i>
        </Typography>
      </Box>
    )
  }
})

export default TextInput
