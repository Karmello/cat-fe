import React from 'react'
import { connect } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { Typography, ButtonGroup, Button, Box } from '@material-ui/core'

import { getPageByKey } from 'client/helpers/index'
import { PageKey, TStore } from 'utils/index'
import dict from './dictionary'

const HomePage = ({ userData }) => {
  //
  const { push } = useHistory()

  const goToAuthPage = () => push(getPageByKey(PageKey.AuthPage).path)

  return (
    <>
      <Typography>{dict.description}</Typography>
      {!userData && (
        <Box mt={10}>
          <ButtonGroup variant="contained" color="secondary">
            <Button onClick={goToAuthPage}>{dict.authButton}</Button>
          </ButtonGroup>
        </Box>
      )}
    </>
  )
}

export default connect((store: TStore) => ({
  userData: store.remoteData.user,
}))(HomePage)
