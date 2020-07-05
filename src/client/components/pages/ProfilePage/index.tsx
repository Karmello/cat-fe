import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'
import qs from 'qs'
import { Grid, Typography } from '@material-ui/core'

import { readUser } from 'client/http/index'
import { toggleLoading } from 'client/store/actions'
import { UserAvatar } from 'client/components/index'

const ProfilePage = () => {
  //
  const dispatch = useDispatch()
  const history = useHistory()
  const [user, setUser] = useState(null)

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
        <Typography variant="h4">{user.username}</Typography>
        <Typography variant="body1">{user.email}</Typography>
      </Grid>
    </Grid>
  )
}

export default connect()(ProfilePage)
