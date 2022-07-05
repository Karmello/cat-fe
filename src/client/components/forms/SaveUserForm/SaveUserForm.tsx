import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { AxiosResponse } from 'axios'

import { COUNTRIES, USER_MIN_AGE, AppEnv } from 'shared/utils/index'
import { TSaveUserFormValues, AppSnackBarType } from 'utils/index'
import { saveUserRequest } from 'client/http/index'
import { toggleSnackBar } from 'client/store/actions'
import { getHandleApiErrorMethod } from 'client/helpers/index'
import dict from 'dictionary/index'

import View from './SaveUserFormView'

const countries = COUNTRIES.map(c => ({
  key: c.value,
  value: c.value,
  flag: c.value.toLowerCase(),
  text: c.label,
}))

countries.unshift({ key: '', value: '', flag: '', text: '' })

let maxDateOfBirth = new Date()

if (process.env.NODE_ENV === AppEnv.Test) maxDateOfBirth = new Date('2007-08-22T16:58:45.343Z')
maxDateOfBirth.setFullYear(maxDateOfBirth.getFullYear() - USER_MIN_AGE)

const initialValues = {
  email: '',
  username: '',
  password: '',
  dateOfBirth: '',
  country: '',
  sex: '',
}

const SaveUserForm = props => {
  //
  const dispatch = useDispatch()
  const { isNew, onAuthSuccess, isMakingRequest } = props
  const [apiErrors, setApiErrors] = useState(null)

  const onRegisterNewUser = (values: TSaveUserFormValues) =>
    saveUserRequest(values, true)
      .then((res: AxiosResponse) => onAuthSuccess(res))
      .catch(getHandleApiErrorMethod(setApiErrors))

  const onUpdateExistingUser = (values: TSaveUserFormValues) =>
    saveUserRequest(values, false)
      .then(() =>
        dispatch(
          toggleSnackBar(AppSnackBarType.Success, dict.settingsPage.userDetails.messages.saved)
        )
      )
      .catch(getHandleApiErrorMethod(setApiErrors))

  return (
    <View
      isNew={isNew}
      initialValues={props.initialValues || initialValues}
      initialErrors={isNew ? initialValues : {}}
      maxDateOfBirth={maxDateOfBirth}
      countries={countries}
      apiErrors={apiErrors}
      onSubmit={isNew ? onRegisterNewUser : onUpdateExistingUser}
      isMakingRequest={isMakingRequest}
      setApiErrors={setApiErrors}
    />
  )
}

export default SaveUserForm
