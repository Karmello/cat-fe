import React, { useState } from 'react'
import { AxiosResponse, AxiosError } from 'axios'
import keys from 'lodash/keys'

import { saveUserRequest } from 'client/http/index'
import { TSaveUserFormValues } from 'utils/index'

import {
  COUNTRIES,
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
} from 'shared/utils/index'

import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
  checkEmail,
} from 'client/validation/index'

import View from './View'

const countries = COUNTRIES.map(c => ({
  key: c.value,
  value: c.value,
  flag: c.value.toLowerCase(),
  text: c.label,
}))

const initialValues = {
  email: '',
  username: '',
  password: '',
  dateOfBirth: '',
  country: '',
}

const SaveUserForm = ({ isNew, onAuthSuccess }) => {
  //
  const [apiErrors, setApiErrors] = useState(null)

  const validate = (values: TSaveUserFormValues, props) =>
    new Promise(resolve => {
      const errors = {} as any

      const emailErr = checkPresence(values.email) || checkEmail(values.email)
      const usernameErr =
        checkPresence(values.username) ||
        checkAlphaChars()(values.username) ||
        checkMinLength(USERNAME_MIN_LENGTH)(values.username) ||
        checkMaxLength(USERNAME_MAX_LENGTH)(values.username)
      const passwordErr =
        checkPresence(values.password) ||
        checkAlphaChars(true)(values.password) ||
        checkMinLength(PASSWORD_MIN_LENGTH)(values.password) ||
        checkMaxLength(PASSWORD_MAX_LENGTH)(values.password)
      const dateOfBirthErr = checkPresence(values.dateOfBirth)
      const countryErr = checkPresence(values.country)

      if (emailErr) errors.email = emailErr
      if (usernameErr) errors.username = usernameErr
      if (passwordErr) errors.password = passwordErr
      if (dateOfBirthErr) errors.dateOfBirth = dateOfBirthErr
      if (countryErr) errors.country = countryErr

      setTimeout(() => resolve(errors))
    })

  const onSubmit = (values: TSaveUserFormValues) => {
    const dateOfBirth = new Date(values.dateOfBirth).toISOString().substring(0, 10)
    return saveUserRequest({ ...values, dateOfBirth }, true)
      .then((res: AxiosResponse) => onAuthSuccess(res))
      .catch((err: AxiosError) => {
        const apiErrors = {}
        keys(err.response.data).forEach(
          key => (apiErrors[key] = err.response.data[key].properties.message)
        )
        setApiErrors(apiErrors)
      })
  }

  return (
    <View
      isNew={isNew}
      initialValues={initialValues}
      countries={countries}
      apiErrors={apiErrors}
      validate={validate}
      onSubmit={onSubmit}
    />
  )
}

export default SaveUserForm
