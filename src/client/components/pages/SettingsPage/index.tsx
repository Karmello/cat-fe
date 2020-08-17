import React from 'react'
import { connect, useDispatch } from 'react-redux'
import { AxiosResponse, AxiosError } from 'axios'

import { SaveUserForm, UpdatePasswordForm, UploadAvatarForm } from 'client/components/index'
import { toggleSnackBar } from 'client/store/actions'
import { updatePasswordRequest } from 'client/http/index'
import { TStore, FormName, AppSnackBarType } from 'utils/index'
import dict from './dictionary'

const SettingsPage = ({ form, remoteData, isLoading }) => {
  //
  const dispatch = useDispatch()

  const onUpdatePassword = (stopSubmit, initialize) => {
    const body = { _id: remoteData.user._id, ...form[FormName.UpdatePasswordForm].values }
    updatePasswordRequest(body)
      .then((res: AxiosResponse) => {
        initialize()
        handleReqSuccess(res)
      })
      .catch(err => {})
  }

  const handleReqSuccess = (res: AxiosResponse) => {
    dispatch(toggleSnackBar(AppSnackBarType.Success, dict.savedMsg))
  }

  return (
    <SaveUserForm initialValues={remoteData.user} onAuthSuccess={handleReqSuccess} />
    /* <UpdatePasswordForm
        onSyncValidationSuccess={onUpdatePassword}
        isLoading={isLoading}
      />
     <UploadAvatarForm userId={remoteData.user._id} /> */
  )
}

export default connect((store: TStore) => ({
  form: store.form,
  remoteData: store.remoteData,
  isLoading: store.app.isLoading,
}))(SettingsPage)
