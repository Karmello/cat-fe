import React, { useState } from 'react'
import { useDispatch } from 'react-redux'

import { TUpdatePasswordFormValues, AppSnackBarType } from 'utils/index'
import { updatePasswordRequest } from 'client/http/index'
import { toggleSnackBar } from 'client/store/actions'
import { getHandleApiErrorMethod } from 'client/helpers/index'
import dict from 'dictionary/index'

import View from './UpdatePasswordFormView'

const initialValues = {
  currentPassword: '',
  newPassword: '',
}

const UpdatePasswordForm = () => {
  //
  const dispatch = useDispatch()
  const [apiErrors, setApiErrors] = useState(null)

  const onUpdatePassword = (values: TUpdatePasswordFormValues, { resetForm }) =>
    updatePasswordRequest(values)
      .then(() => {
        resetForm(initialValues)
        dispatch(toggleSnackBar(AppSnackBarType.Success, dict.settingsPage.password.messages.saved))
      })
      .catch(getHandleApiErrorMethod(setApiErrors))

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
