import React, { FunctionComponent, useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'
import keys from 'lodash/keys'
import { AxiosResponse } from 'axios'
import { Paper } from '@material-ui/core'

import { IUser } from 'shared/utils/index'
import { registerUserRequest, authenticateUserRequest } from 'client/http/index'
import { toggleLoading } from 'client/store/actions'
import { getPageByKey, getAuthToken } from 'client/helpers/index'
import { AuthenticationForm, RegistrationForm, SwitchControl } from 'client/components/index'
import { TStore, TForm, PageKey, FormName } from 'utils/index'

import useGlobalStyles from 'client/styles'
import dict from './dictionary'

type TProps = {
  form: TForm
  userData: IUser
}

const AuthPage: FunctionComponent<TProps> = ({ form, userData }: TProps) => {
  //
  const [activeFormIndex, setActiveFormIndex] = useState(0)
  const [authFormAsyncErrMsg, setAuthFormAsyncErrMsg] = useState('')
  const [regFormAsyncErrors, setRegFormAsyncErrors] = useState(null)
  const dispatch = useDispatch()
  const { push } = useHistory()
  const globalClasses = useGlobalStyles()

  useEffect(() => handleClearErrMsg(), [activeFormIndex])

  const onLoginButtonClick = () => {
    authenticateUserRequest(form[FormName.AuthenticationForm].values)
      .then((res: AxiosResponse) => handleReqSuccess(res))
      .catch(err => setAuthFormAsyncErrMsg(err.response.data))
  }

  const onRegisterButtonClick = (stopSubmit: (errors: {}) => void) => {
    registerUserRequest(form[FormName.RegistrationForm].values)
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

  const handleFormSwitch = (checked: boolean) => setActiveFormIndex(Number(checked))

  const handleClearErrMsg = () => {
    setAuthFormAsyncErrMsg('')
    setRegFormAsyncErrors(null)
  }

  if (getAuthToken() && userData) {
    if (activeFormIndex === 1) setActiveFormIndex(0)
    return null
  }

  return (
    <div style={{ width: '450px', maxWidth: '100%', marginTop: '25px' }}>
      <Paper>
        <div
          className={globalClasses.rightAligned}
          style={{ paddingTop: '10px', paddingRight: '25px' }}
        >
          <SwitchControl
            labels={[dict.switch.off, dict.switch.on]}
            labelPlacement="start"
            onChange={handleFormSwitch}
          />
        </div>
        {activeFormIndex === 0 && (
          <AuthenticationForm
            onSyncValidationSuccess={onLoginButtonClick}
            errMsg={authFormAsyncErrMsg}
            clearErrMsg={handleClearErrMsg}
          />
        )}
        {activeFormIndex === 1 && (
          <RegistrationForm
            onSyncValidationSuccess={onRegisterButtonClick}
            errMsgs={regFormAsyncErrors}
            clearErrMsg={handleClearErrMsg}
          />
        )}
      </Paper>
    </div>
  )
}

export default connect((store: TStore) => ({
  form: store.form,
  userData: store.remoteData.user,
}))(AuthPage)
