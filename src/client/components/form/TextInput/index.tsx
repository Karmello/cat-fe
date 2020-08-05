import React, { memo } from 'react'
import { Field } from 'redux-form'
import { Typography, Box } from '@material-ui/core'

import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
  checkEmail,
} from 'client/validation/index'

import { TextField } from 'client/components/index'
import dict from './dictionary'

type TProps = {
  name?: string
  type?: string
  label?: string
  text?: string
  minLength?: number
  maxLength?: number
  allowEmpty?: boolean
  allowSpecialChars?: boolean
  disabled?: boolean
}

const TextInput = memo(
  ({
    name,
    type,
    label,
    text,
    minLength,
    maxLength,
    allowEmpty,
    allowSpecialChars,
    disabled,
  }: TProps) => {
    //
    if (name) {
      //
      const validation = []
      if (!allowEmpty) validation.push(checkPresence)

      if (type === 'email') {
        validation.push(checkEmail)
      } else {
        !allowSpecialChars && validation.push(checkAlphaChars(type === 'password'))
        minLength && validation.push(checkMinLength(minLength))
        maxLength && validation.push(checkMaxLength(maxLength))
      }

      return (
        <Box mb={3}>
          <Field
            component={TextField}
            name={name}
            type={type}
            label={label}
            validate={validation}
            disabled={disabled}
            placeholder={
              type === 'email'
                ? dict.emailPlaceholder
                : dict.getTextPlaceholder(minLength, maxLength)
            }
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
  }
)

export default TextInput
