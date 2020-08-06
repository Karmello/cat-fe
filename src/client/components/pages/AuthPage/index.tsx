import React, { FunctionComponent, useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'
import keys from 'lodash/keys'
import { AxiosResponse } from 'axios'

import { IUser } from 'shared/utils/index'
import { saveUserRequest, authenticateUserRequest } from 'client/http/index'
import { toggleLoading } from 'client/store/actions'
import { getPageByKey } from 'client/helpers/index'
import { TStore, TForm, PageKey, FormName, TAuthenticationFormValues } from 'utils/index'

import View from './View'

type TProps = {
  form: TForm
  userData: IUser
}

const AuthPage: FunctionComponent<TProps> = ({ form, userData }: TProps) => {
  //
  const [authFormAsyncErrMsg, setAuthFormAsyncErrMsg] = useState('')
  const dispatch = useDispatch()
  const { push } = useHistory()

  const handleClearAuthErrMsg = () => setAuthFormAsyncErrMsg('')

  const onLoginButtonClick = (formValues: TAuthenticationFormValues) => {
    authenticateUserRequest(formValues)
      .then((res: AxiosResponse) => handleReqSuccess(res))
      .catch(err => setAuthFormAsyncErrMsg(err.response.data))
  }

  const onRegisterButtonClick = (stopSubmit: (errors: {}) => void) => {
    saveUserRequest(form[FormName.SaveUserForm].values, true)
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

  useEffect(() => handleClearAuthErrMsg(), [])

  return (
    <View
      authFormAsyncErrMsg={authFormAsyncErrMsg}
      onLoginButtonClick={onLoginButtonClick}
      onRegisterButtonClick={onRegisterButtonClick}
      handleClearAuthErrMsg={handleClearAuthErrMsg}
    />
  )
}

export default connect((store: TStore) => ({
  form: store.form,
  userData: store.remoteData.user,
}))(AuthPage)
