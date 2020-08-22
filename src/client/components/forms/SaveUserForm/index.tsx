import React, { useState } from 'react'
import { AxiosResponse, AxiosError } from 'axios'
import keys from 'lodash/keys'

import { COUNTRIES, USER_MIN_AGE, Env } from 'shared/utils/index'
import { saveUserRequest } from 'client/http/index'
import { TSaveUserFormValues, AppSnackBarType } from 'utils/index'
import { toggleSnackBar } from 'client/store/actions'
import dict from 'client/components/dictionary'

import View from './View'

const countries = COUNTRIES.map(c => ({
  key: c.value,
  value: c.value,
  flag: c.value.toLowerCase(),
  text: c.label,
}))

countries.unshift({ key: '', value: '', flag: '', text: '' })

let maxDateOfBirth = new Date()
if (process.env.NODE_ENV === Env.Test) maxDateOfBirth = new Date('2007-08-22T16:58:45.343Z')
maxDateOfBirth.setFullYear(maxDateOfBirth.getFullYear() - USER_MIN_AGE)

const initialValues = {
  email: '',
  username: '',
  password: '',
  dateOfBirth: '',
  country: '',
}

const SaveUserForm = props => {
  //
  const { dispatch, isNew } = props
  const [apiErrors, setApiErrors] = useState(null)

  const handleError = (err: AxiosError) => {
    const apiErrors = {}
    keys(err.response.data).forEach(
      key => (apiErrors[key] = err.response.data[key].properties.message)
    )
    setApiErrors(apiErrors)
  }

  const onRegisterNewUser = (values: TSaveUserFormValues) =>
    saveUserRequest(values, true)
      .then((res: AxiosResponse) => dispatch(toggleSnackBar(AppSnackBarType.Success, dict.saved)))
      .catch(handleError)

  const onUpdateExistingUser = (values: TSaveUserFormValues) =>
    saveUserRequest(values, false)
      .then((res: AxiosResponse) => dispatch(toggleSnackBar(AppSnackBarType.Success, dict.saved)))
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
