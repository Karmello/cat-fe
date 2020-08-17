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

const SaveUserForm = props => {
  //
  const { isNew, onAuthSuccess } = props
  const [apiErrors, setApiErrors] = useState(null)

  const handleError = (err: AxiosError) => {
    const apiErrors = {}
    console.log(err)
    keys(err.response.data).forEach(
      key => (apiErrors[key] = err.response.data[key].properties.message)
    )
    setApiErrors(apiErrors)
  }

  const onRegisterNewUser = (values: TSaveUserFormValues) =>
    saveUserRequest(values, true)
      .then((res: AxiosResponse) => onAuthSuccess(res))
      .catch(handleError)

  const onUpdateExistingUser = (values: TSaveUserFormValues) =>
    saveUserRequest(values, false)
      .then((res: AxiosResponse) => onAuthSuccess(res))
      .catch(handleError)

  return (
    <View
      isNew={isNew}
      initialValues={props.initialValues || initialValues}
      initialErrors={isNew ? initialValues : {}}
      maxDateOfBirth={maxDateOfBirth}
      countries={countries}
      apiErrors={apiErrors}
      setApiErrors={setApiErrors}
      onSubmit={isNew ? onRegisterNewUser : onUpdateExistingUser}
    />
  )
}

export default SaveUserForm
