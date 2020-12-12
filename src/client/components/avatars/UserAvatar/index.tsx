import React from 'react'

import { BucketImgLoader } from 'client/components/index'
import { getUserAvatarUrl } from 'client/helpers/index'
import userDefaultAvatar from 'src/assets/user.png'

type TProps = {
  customUserId?: string
  size?: 'S' | 'M' | 'L'
  onClick?: () => void
}

const UserAvatar = ({ customUserId, size, onClick }: TProps) => {
  return (
    <BucketImgLoader
      size={size}
      src={getUserAvatarUrl(customUserId)}
      defaultImg={userDefaultAvatar}
      onClick={onClick}
    />
  )
}

export default UserAvatar
