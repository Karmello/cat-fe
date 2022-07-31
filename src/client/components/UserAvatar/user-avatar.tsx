import React from 'react'

import { getUserAvatarUrl } from 'client/helpers/index'
import BucketImgLoader from './bucket-img-loader'

type TProps = {
  customUserId?: string
  size?: 'S' | 'M' | 'L'
  onClick?: () => void
}

const UserAvatar = ({ customUserId, size, onClick }: TProps) => {
  //
  const avatarDefault = require('src/assets/avatar-default.png')

  return (
    <BucketImgLoader size={size} src={getUserAvatarUrl(customUserId)} defaultImg={avatarDefault} onClick={onClick} />
  )
}

export default UserAvatar
