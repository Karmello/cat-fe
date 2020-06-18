import React from 'react'
import { connect } from 'react-redux'
import { Grid, Typography } from '@material-ui/core'

import { ImageLoader } from 'client/components/index'
import { getUserAvatarUrl } from 'client/helpers/index'
import { TStore } from 'utils/index'
import { IUser } from 'shared/utils/index'

type TProps = {
  userData: IUser
}

const ProfilePage = ({ userData }: TProps) => (
  <Grid container spacing={10}>
    <Grid item>
      <ImageLoader size="L" src={getUserAvatarUrl(userData._id)} />
    </Grid>
    <Grid item>
      <Typography variant="h5">{userData.username}</Typography>
      <Typography variant="caption">{userData.email}</Typography>
    </Grid>
  </Grid>
)

export default connect((store: TStore) => ({
  userData: store.remoteData.user,
}))(ProfilePage)
