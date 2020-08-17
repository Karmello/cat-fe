import React, { useState } from 'react'
import { AxiosResponse, AxiosError } from 'axios'
import keys from 'lodash/keys'

import { updatePasswordRequest } from 'client/http/index'
import { toggleSnackBar } from 'client/store/actions'
import { TUpdatePasswordFormValues, AppSnackBarType } from 'utils/index'
import dict from 'client/components/dictionary'

import View from './View'

const initialValues = {
  currentPassword: '',
  newPassword: '',
}

const UpdatePasswordForm = ({ dispatch }) => {
  //
  const [apiErrors, setApiErrors] = useState(null)

  const handleError = (err: AxiosError) => {
    const apiErrors = {}
    keys(err.response.data).forEach(key => (apiErrors[key] = err.response.data[key].message))
    setApiErrors(apiErrors)
  }

  const onUpdatePassword = (values: TUpdatePasswordFormValues, { resetForm }) =>
    updatePasswordRequest(values)
      .then((res: AxiosResponse) => {
        resetForm(initialValues)
        dispatch(toggleSnackBar(AppSnackBarType.Success, dict.saved))
      })
      .catch(handleError)

  return (
    <View
      initialValues={initialValues}
      initialErrors={initialValues}
      apiErrors={apiErrors}
      setApiErrors={setApiErrors}
      onSubmit={onUpdatePassword}
    />
  )
}

export default UpdatePasswordForm
