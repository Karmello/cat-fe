import React, { FunctionComponent } from 'react'
import { connect, useDispatch } from 'react-redux'
import { ButtonGroup, Button } from '@material-ui/core'

import { registerUserRequest, authenticateUserRequest } from 'client/http/index'
import { toggleLoading } from 'client/store/actions'
import { CardLayout, UserAvatar } from 'client/components'
import useGlobalStyles from 'client/styles'
import dict from './dictionary'

const RootPage: FunctionComponent = () => {
  //
  const globalClasses = useGlobalStyles()
  const dispatch = useDispatch()

  const onLoginButtonClick = () => {
    authenticateUserRequest().then(() => dispatch(toggleLoading(false)))
  }

  const onRegisterButtonClick = () => {
    registerUserRequest({ username: 'Karmello' }).then(() => dispatch(toggleLoading(false)))
  }

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <CardLayout
        AvatarComponent={<UserAvatar />}
        title={dict.form.title}
        subheader={dict.form.subheader}
        stretch
      >
        <div>form content</div>
        <div>
          <div className={globalClasses.rightAligned}>
            <ButtonGroup variant="contained" color="secondary">
              <Button onClick={onLoginButtonClick}>{dict.form.buttons.logIn}</Button>
              <Button onClick={onRegisterButtonClick}>{dict.form.buttons.register}</Button>
            </ButtonGroup>
          </div>
        </div>
      </CardLayout>
    </div>
  )
}

export default connect()(RootPage)
