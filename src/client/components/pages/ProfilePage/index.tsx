import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'
import qs from 'qs'
import { Grid, Typography, Box, Paper, Divider } from '@material-ui/core'

import { IUser, COUNTRIES } from 'shared/utils/index'
import { readUser } from 'client/http/index'
import { toggleLoading } from 'client/store/actions'
import { UserAvatar } from 'client/components/index'
import { COUNTRY_FLAG_SIZE } from 'utils/index'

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

  const src = `https://www.countryflags.io/${user.country.toLowerCase()}/shiny/${COUNTRY_FLAG_SIZE}.png`
  const countryLabel = COUNTRIES.find(item => item.value === user.country).label

  return (
    <div style={{ maxWidth: '550px' }}>
      <Paper>
        <div style={{ padding: '25px 50px 25px 50px' }}>
          <Grid container justify="space-between">
            <Grid item>
              <Box mb={2}>
                <Typography variant="h5">{user.username}</Typography>
                <Typography variant="caption">{user.email}</Typography>
                <Box mt={1} mb={2}>
                  <Divider />
                </Box>
                <img
                  src={src}
                  title={countryLabel}
                  alt={countryLabel}
                  width={COUNTRY_FLAG_SIZE}
                  height={COUNTRY_FLAG_SIZE}
                />
              </Box>
              <Typography variant="body2">{dict.getUserSinceInfo(user.timestamp)}</Typography>
            </Grid>
            <Grid item>
              <UserAvatar customUserId={user._id} size="L" />
            </Grid>
          </Grid>
        </div>
      </Paper>
    </div>
  )
}

export default connect()(ProfilePage)
