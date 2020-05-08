import React, { FunctionComponent } from 'react'
import { connect, useDispatch } from 'react-redux'

import { registerUserRequest, authenticateUserRequest } from 'client/http/index'
import { toggleLoading } from 'client/store/actions'

import { AuthenticationForm, RegistrationForm } from 'client/components/index'

const RootPage: FunctionComponent = () => {
  //
  const dispatch = useDispatch()

  const onLoginButtonClick = () => {
    authenticateUserRequest().then(() => dispatch(toggleLoading(false)))
  }

  const onRegisterButtonClick = () => {
    registerUserRequest({ username: 'Karmello' }).then(() => dispatch(toggleLoading(false)))
  }

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <AuthenticationForm onSubmit={onLoginButtonClick} />
      <RegistrationForm onSubmit={onRegisterButtonClick} />
    </div>
  )
}

export default connect()(RootPage)
