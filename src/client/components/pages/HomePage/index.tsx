import React from 'react'
import { connect } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { Typography, ButtonGroup, Button, Box, Grid } from '@material-ui/core'

import { getPageByKey } from 'client/helpers/index'
import { PageKey, TStore } from 'utils/index'
import dict from './dictionary'
import logo from 'src/assets/logo.png'

const HomePage = ({ userData }) => {
  //
  const { push } = useHistory()

  const goToAuthPage = () => push(getPageByKey(PageKey.AuthPage).path)

  return (
    <Grid container direction="row" justify="center" alignItems="stretch" spacing={5}>
      <Grid item style={{ flex: 1 }}>
        <Typography>{dict.description}</Typography>
        {!userData && (
          <Box mt={5}>
            <ButtonGroup variant="contained" color="secondary">
              <Button onClick={goToAuthPage}>{dict.authButton}</Button>
            </ButtonGroup>
          </Box>
        )}
      </Grid>
      <Grid item>
        <div style={{ textAlign: 'right' }}>
          <img src={logo} alt="" />
        </div>
      </Grid>
    </Grid>
  )
}

export default connect((store: TStore) => ({
  userData: store.remoteData.user,
}))(HomePage)
