import React from 'react'
import { connect } from 'react-redux'

import { ImageLoader } from 'client/components/index'
import { getUserAvatarUrl } from 'client/helpers'
import { TStore } from 'utils/index'
import { IUser } from 'shared/utils/index'

type TProps = {
  user: IUser
  size?: 'S' | 'M' | 'L'
  onClick?: () => void
}

const CurrentUserAvatar = ({ user, size, onClick }: TProps) => {
  if (!user || !user._id) return null
  return <ImageLoader size={size} src={getUserAvatarUrl(user._id)} onClick={onClick} />
}

export default connect((store: TStore) => ({
  user: store.remoteData.user,
}))(CurrentUserAvatar)
