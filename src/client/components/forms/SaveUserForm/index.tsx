import React, { useState } from 'react'
import { AxiosResponse, AxiosError } from 'axios'
import keys from 'lodash/keys'

import { COUNTRIES } from 'shared/utils/index'
import { saveUserRequest } from 'client/http/index'
import { TSaveUserFormValues } from 'utils/index'

import View from './View'

const countries = COUNTRIES.map(c => ({
  key: c.value,
  value: c.value,
  flag: c.value.toLowerCase(),
  text: c.label,
}))

countries.unshift({ key: '', value: '', flag: '', text: '' })

const maxDateOfBirth = new Date()
maxDateOfBirth.setFullYear(maxDateOfBirth.getFullYear() - 13)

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
      maxDateOfBirth={maxDateOfBirth}
      countries={countries}
      apiErrors={apiErrors}
      setApiErrors={setApiErrors}
      onSubmit={onSubmit}
    />
  )
}

export default SaveUserForm
