import React from 'react'
import { connect } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { Typography, ButtonGroup, Button, Box } from '@material-ui/core'

import { getPageByKey } from 'client/helpers/index'
import { PageKey, TStore } from 'utils/index'
import dict from './dictionary'

const HomePage = ({ user }) => {
  //
  const { push } = useHistory()

  const goToAuthPage = () => push(getPageByKey(PageKey.AuthPage).path)

  return (
    <>
      <Box mb={1}>
        <Typography variant="h5">{dict.getHeading(user)}</Typography>
      </Box>
      <Typography variant="body1">Welcome to the ASK THE WORLD app.</Typography>
      {!user && (
        <Box mt={5}>
          <ButtonGroup variant="contained" color="secondary">
            <Button onClick={goToAuthPage}>{dict.authButton}</Button>
          </ButtonGroup>
        </Box>
      )}
    </>
  )
}

export default connect((store: TStore) => ({
  user: store.remoteData.user,
}))(HomePage)
