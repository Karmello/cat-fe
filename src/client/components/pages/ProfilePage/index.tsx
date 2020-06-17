import React from 'react'
import { connect } from 'react-redux'

import { ImageLoader } from 'client/components/index'
import { getUserAvatarUrl } from 'client/helpers/index'
import { TStore } from 'utils/index'

const ProfilePage = ({ userData }) => <ImageLoader size="L" src={getUserAvatarUrl(userData._id)} />

export default connect((store: TStore) => ({
  userData: store.remoteData.user,
}))(ProfilePage)
