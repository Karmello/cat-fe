import React from 'react'
import { connect, useDispatch } from 'react-redux'
import keys from 'lodash/keys'
import values from 'lodash/values'
import { AxiosResponse } from 'axios'
import { Paper } from '@material-ui/core'

import {
  PageTabs,
  SaveUserForm,
  ChangePasswordForm,
  UploadAvatarForm,
} from 'client/components/index'

import { toggleLoading, toggleSnackBar } from 'client/store/actions'
import { saveUserRequest } from 'client/http/index'
import { TStore, FormName, AppSnackBarType } from 'utils/index'
import dict from './dictionary'

const SettingsPage = ({ form, remoteData, isLoading }) => {
  //
  const dispatch = useDispatch()

  const onUpdatePersonalDetails = (stopSubmit: (errors: {}) => void) => {
    saveUserRequest(form[FormName.SaveUserForm].values, false)
      .then((res: AxiosResponse) => handleReqSuccess(res))
      .catch(err => {
        const errors = {}
        keys(err.response.data).forEach(key => (errors[key] = err.response.data[key].message))
        stopSubmit(errors)
      })
  }

  const handleReqSuccess = (res: AxiosResponse) => {
    dispatch(toggleLoading(false))
    dispatch(toggleSnackBar(AppSnackBarType.Success, dict.savedMsg))
  }

  return (
    <PageTabs tabs={values(dict.tabs)} numOfPages={0} showContent={true}>
      <div style={{ width: '450px', maxWidth: '100%' }}>
        <Paper>
          <SaveUserForm
            initialValues={remoteData.user}
            onSyncValidationSuccess={onUpdatePersonalDetails}
            isLoading={isLoading}
          />
        </Paper>
      </div>
      <div style={{ width: '450px', maxWidth: '100%' }}>
        <Paper>
          <ChangePasswordForm isLoading={isLoading} />
        </Paper>
      </div>
      <div style={{ width: '900px', maxWidth: '100%' }}>
        <Paper>
          <UploadAvatarForm userId={remoteData.user._id} />
        </Paper>
      </div>
      <div></div>
    </PageTabs>
  )
}

export default connect((store: TStore) => ({
  form: store.form,
  remoteData: store.remoteData,
  isLoading: store.app.isLoading,
}))(SettingsPage)
