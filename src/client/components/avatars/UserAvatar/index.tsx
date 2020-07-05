import React from 'react'
import { connect } from 'react-redux'

import { BucketImgLoader } from 'client/components/index'
import { getUserAvatarUrl } from 'client/helpers'
import { TStore } from 'utils/index'
import { IUser } from 'shared/utils/index'

type TProps = {
  currentUser: IUser
  customUserId?: string
  size?: 'S' | 'M' | 'L'
  onClick?: () => void
}

const UserAvatar = ({ currentUser, customUserId, size, onClick }: TProps) => {
  if (!customUserId && !currentUser) return null
  return (
    <BucketImgLoader
      size={size}
      src={getUserAvatarUrl(customUserId || currentUser._id)}
      onClick={onClick}
    />
  )
}

export default connect((store: TStore) => ({
  currentUser: store.remoteData.user,
}))(UserAvatar)
