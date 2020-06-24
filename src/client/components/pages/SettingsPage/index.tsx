import React from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'
import keys from 'lodash/keys'
import values from 'lodash/values'
import { AxiosResponse } from 'axios'
import { Paper } from '@material-ui/core'

import { PageTabs, SaveUserForm } from 'client/components/index'
import { getPageByKey } from 'client/helpers/index'
import { toggleLoading } from 'client/store/actions'
import { saveUserRequest } from 'client/http/index'
import { TStore, FormName, PageKey } from 'utils/index'
import dict from './dictionary'

const SettingsPage = ({ form, remoteData }) => {
  //
  const dispatch = useDispatch()
  const { push } = useHistory()

  const onSaveButtonClick = (stopSubmit: (errors: {}) => void) => {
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
    push(getPageByKey(PageKey.HomePage).path)
  }

  return (
    <PageTabs tabs={values(dict.tabs)} numOfPages={0} showContent={true}>
      <div style={{ width: '450px', maxWidth: '100%' }}>
        <Paper>
          <SaveUserForm
            initialValues={remoteData.user}
            onSyncValidationSuccess={onSaveButtonClick}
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
  form: store.form,
  remoteData: store.remoteData,
}))(SettingsPage)
