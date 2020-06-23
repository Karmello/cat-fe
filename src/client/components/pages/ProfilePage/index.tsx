import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'
import qs from 'qs'
import { Grid, Typography } from '@material-ui/core'

import { readUser } from 'client/http/requests/index'
import { toggleLoading } from 'client/store/actions'
import { ImageLoader } from 'client/components/index'
import { getUserAvatarUrl } from 'client/helpers/index'
import { TStore } from 'utils/index'
import { IUser } from 'shared/utils/index'

type TProps = {
  userData: IUser
}

const ProfilePage = ({ userData }: TProps) => {
  //
  const dispatch = useDispatch()
  const history = useHistory()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const checkQueryParam = location => {
      const { _id } = qs.parse(location.search.substring(1))
      if (_id) {
        if (_id === userData._id) {
          setUser(userData)
        } else {
          readUser(_id as string).then(res => {
            setUser(res.data)
            dispatch(toggleLoading(false))
          })
        }
      }
    }
    const unsubscribe = history.listen(location => checkQueryParam(location))
    if (!user) checkQueryParam(history.location)
    return () => unsubscribe()
  }, [dispatch, history, userData, user])

  if (!user) return null

  return (
    <Grid container spacing={10}>
      <Grid item>
        <ImageLoader size="L" src={getUserAvatarUrl(user._id)} />
      </Grid>
      <Grid item>
        <Typography variant="h4">{user.username}</Typography>
        <Typography variant="body1">{user.email}</Typography>
      </Grid>
    </Grid>
  )
}

export default connect((store: TStore) => ({
  userData: store.remoteData.user,
}))(ProfilePage)
