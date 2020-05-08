import React, { FunctionComponent, useState } from 'react'
import { connect, useDispatch } from 'react-redux'

import { registerUserRequest, authenticateUserRequest } from 'client/http/index'
import { toggleLoading } from 'client/store/actions'
import { newUserMock, dbUserMock } from 'mocks/index'
import { AuthenticationForm, RegistrationForm, SwitchControl } from 'client/components/index'

import useGlobalStyles from 'client/styles'
import dict from './dictionary'

const RootPage: FunctionComponent = () => {
  //
  const globalClasses = useGlobalStyles()
  const dispatch = useDispatch()
  const [activeFormIndex, setActiveFormIndex] = useState(0)

  const onLoginButtonClick = () => {
    authenticateUserRequest(dbUserMock).then(() => dispatch(toggleLoading(false)))
  }

  const onRegisterButtonClick = () => {
    registerUserRequest(newUserMock).then(() => dispatch(toggleLoading(false)))
  }

  const handleFormSwitch = (checked: boolean) => setActiveFormIndex(Number(checked))

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <div className={globalClasses.rightAligned}>
        <SwitchControl
          labels={[dict.switch.off, dict.switch.on]}
          onChange={handleFormSwitch}
          labelPlacement="start"
        />
      </div>
      {activeFormIndex === 0 && <AuthenticationForm onSubmit={onLoginButtonClick} />}
      {activeFormIndex === 1 && <RegistrationForm onSubmit={onRegisterButtonClick} />}
    </div>
  )
}

export default connect()(RootPage)
