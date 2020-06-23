import React from 'react'
import { connect } from 'react-redux'
import values from 'lodash/values'
import { Paper } from '@material-ui/core'

import { PageTabs, SaveUserForm } from 'client/components/index'
import { TStore } from 'utils/index'
import dict from './dictionary'

const SettingsPage = ({ remoteData }) => {
  //
  const onRegisterButtonClick = (stopSubmit: (errors: {}) => void) => {
    registerUserRequest(form[FormName.SaveUserForm].values)
      .then((res: AxiosResponse) => handleReqSuccess(res))
      .catch(err => {
        const errors = {}
        keys(err.response.data).forEach(key => (errors[key] = err.response.data[key].message))
        stopSubmit(errors)
      })
  }

  return (
    <PageTabs tabs={values(dict.tabs)} numOfPages={0} showContent={true}>
      <div style={{ width: '450px', maxWidth: '100%' }}>
        <Paper>
          <SaveUserForm
            initialValues={remoteData.user}
            onSyncValidationSuccess={onRegisterButtonClick}
          />
        </Paper>
      </div>
      <div></div>
      <div></div>
      <div></div>
    </PageTabs>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(SettingsPage)
