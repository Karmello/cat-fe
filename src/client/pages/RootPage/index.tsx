import React, { FunctionComponent } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Typography, ButtonGroup, Button, Box } from '@material-ui/core'

import { registerUserRequest, authenticateUserRequest } from 'client/http/index'
import { toggleLoading } from 'client/store/actions'
import dict from './dictionary'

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
    <>
      <Box m={3}>
        <Typography>{dict.introduction}</Typography>
      </Box>
      <ButtonGroup variant="contained" color="secondary">
        <Button onClick={onLoginButtonClick}>{dict.buttons.logIn}</Button>
        <Button onClick={onRegisterButtonClick}>{dict.buttons.register}</Button>
      </ButtonGroup>
    </>
  )
}

export default connect()(RootPage)
