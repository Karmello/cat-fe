import React, { FunctionComponent } from 'react'
import { Typography, ButtonGroup, Button, Box } from '@material-ui/core'

import dict from './dictionary'

const RootPage: FunctionComponent = () => {
  //
  return (
    <>
      <Box m={3}>
        <Typography>{dict.introduction}</Typography>
      </Box>
      <ButtonGroup variant="contained" color="secondary">
        <Button onClick={() => null}>{dict.buttons.logIn}</Button>
        <Button onClick={() => null}>{dict.buttons.register}</Button>
      </ButtonGroup>
    </>
  )
}

export default RootPage
