import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'
import qs from 'qs'
import { Grid, Typography, Box } from '@material-ui/core'

import { IUser, COUNTRIES } from 'shared/utils/index'
import { readUser } from 'client/http/index'
import { toggleLoading } from 'client/store/actions'
import { UserAvatar } from 'client/components/index'

import dict from './dictionary'

const ProfilePage = () => {
  //
  const dispatch = useDispatch()
  const history = useHistory()
  const [user, setUser] = useState<IUser>(null)

  useEffect(() => {
    const checkQueryParam = location => {
      const { _id } = qs.parse(location.search.substring(1))
      if (_id) {
        readUser(_id as string).then(res => {
          setUser(res.data)
          dispatch(toggleLoading(false))
        })
      }
    }
    const unsubscribe = history.listen(location => checkQueryParam(location))
    if (!user) checkQueryParam(history.location)
    return () => unsubscribe()
  }, [dispatch, history, user])

  if (!user) return null

  return (
    <Grid container spacing={10}>
      <Grid item>
        <UserAvatar customUserId={user._id} size="L" />
      </Grid>
      <Grid item>
        <Typography variant="h5">{user.username}</Typography>
        <Typography variant="body2">{user.email}</Typography>
        <Box mt={3}>
          <Typography variant="body1">
            {COUNTRIES.find(item => item.value === user.country).label}
          </Typography>
          <Typography variant="body1">{dict.getAgeInfo(user.dateOfBirth)}</Typography>
          <Typography variant="body1">{dict.getUserSinceInfo(user.timestamp)}</Typography>
        </Box>
      </Grid>
    </Grid>
  )
}

export default connect()(ProfilePage)
