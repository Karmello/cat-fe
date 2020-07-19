import React from 'react'
import { connect, useDispatch } from 'react-redux'
import keys from 'lodash/keys'
import values from 'lodash/values'
import { AxiosResponse, AxiosError } from 'axios'
import { Paper } from '@material-ui/core'

import { Tabs, SaveUserForm, UpdatePasswordForm, UploadAvatarForm } from 'client/components/index'
import { toggleLoading, toggleSnackBar } from 'client/store/actions'
import { saveUserRequest, updatePasswordRequest } from 'client/http/index'
import { TStore, FormName, AppSnackBarType } from 'utils/index'
import dict from './dictionary'

const SettingsPage = ({ form, remoteData, isLoading }) => {
  //
  const dispatch = useDispatch()

  const onUpdatePersonalDetails = stopSubmit => {
    saveUserRequest(form[FormName.SaveUserForm].values, false)
      .then((res: AxiosResponse) => handleReqSuccess(res))
      .catch(err => handleReqFailure(err, stopSubmit))
  }

  const onUpdatePassword = (stopSubmit, initialize) => {
    const body = { _id: remoteData.user._id, ...form[FormName.UpdatePasswordForm].values }
    updatePasswordRequest(body)
      .then((res: AxiosResponse) => {
        initialize()
        handleReqSuccess(res)
      })
      .catch(err => handleReqFailure(err, stopSubmit))
  }

  const handleReqSuccess = (res: AxiosResponse) => {
    dispatch(toggleLoading(false))
    dispatch(toggleSnackBar(AppSnackBarType.Success, dict.savedMsg))
  }

  const handleReqFailure = (err: AxiosError, stopSubmit) => {
    const errors = {}
    keys(err.response.data).forEach(key => (errors[key] = err.response.data[key].message))
    stopSubmit(errors)
  }

  return (
    <Tabs tabs={values(dict.tabs)}>
      {(tabNum: number) => (
        <>
          {tabNum === 1 && (
            <div style={{ width: '450px', maxWidth: '100%' }}>
              <Paper>
                <SaveUserForm
                  initialValues={remoteData.user}
                  onSyncValidationSuccess={onUpdatePersonalDetails}
                  isLoading={isLoading}
                />
              </Paper>
            </div>
          )}
          {tabNum === 2 && (
            <div style={{ width: '450px', maxWidth: '100%' }}>
              <Paper>
                <UpdatePasswordForm
                  onSyncValidationSuccess={onUpdatePassword}
                  isLoading={isLoading}
                />
              </Paper>
            </div>
          )}
          {tabNum === 3 && (
            <div style={{ width: '900px', maxWidth: '100%' }}>
              <Paper>
                <UploadAvatarForm userId={remoteData.user._id} />
              </Paper>
            </div>
          )}
          {tabNum === 4 && <div></div>}
        </>
      )}
    </Tabs>
  )
}

export default connect((store: TStore) => ({
  form: store.form,
  remoteData: store.remoteData,
  isLoading: store.app.isLoading,
}))(SettingsPage)
