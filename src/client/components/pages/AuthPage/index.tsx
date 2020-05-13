import React, { FunctionComponent, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { Paper } from '@material-ui/core'

import { IUser } from 'shared/utils/index'
import { registerUserRequest, authenticateUserRequest } from 'client/http/index'
import { toggleLoading } from 'client/store/actions'
import { getPageByKey, getAuthToken, setAuthToken } from 'client/helpers/index'
import { newUserMock, dbUserMock } from 'mocks/index'
import { AuthenticationForm, RegistrationForm, SwitchControl } from 'client/components/index'
import { TStore, PageKey } from 'utils/index'

import useGlobalStyles from 'client/styles'
import dict from './dictionary'

type TProps = {
  userData: IUser
}

const AuthPage: FunctionComponent<TProps> = ({ userData }: TProps) => {
  //
  const [activeFormIndex, setActiveFormIndex] = useState(0)
  const dispatch = useDispatch()
  const { push } = useHistory()
  const globalClasses = useGlobalStyles()

  const onLoginButtonClick = () => {
    authenticateUserRequest(dbUserMock).then(() => handleReqEnd())
  }

  const onRegisterButtonClick = () => {
    registerUserRequest(newUserMock).then(() => handleReqEnd())
  }

  const handleReqEnd = () => {
    setAuthToken('1234')
    dispatch(toggleLoading(false))
    push(getPageByKey(PageKey.HomePage).path)
  }

  const handleFormSwitch = (checked: boolean) => setActiveFormIndex(Number(checked))

  if (getAuthToken() && userData) {
    if (activeFormIndex === 1) setActiveFormIndex(0)
    return null
  }

  return (
    <div style={{ width: '700px', maxWidth: '100%', marginBottom: '100px' }}>
      <Paper>
        <div
          className={globalClasses.rightAligned}
          style={{ paddingTop: '10px', paddingRight: '25px' }}
        >
          <SwitchControl
            labels={[dict.switch.off, dict.switch.on]}
            onChange={handleFormSwitch}
            labelPlacement="start"
          />
        </div>
        {activeFormIndex === 0 && <AuthenticationForm onValidationSuccess={onLoginButtonClick} />}
        {activeFormIndex === 1 && <RegistrationForm onValidationSuccess={onRegisterButtonClick} />}
      </Paper>
    </div>
  )
}

export default connect((store: TStore) => ({
  userData: store.remoteData.user,
}))(AuthPage)
