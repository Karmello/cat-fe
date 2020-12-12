import React from 'react'

import { Sex } from 'shared/utils/index'
import { BucketImgLoader } from 'client/components/index'
import { getUserAvatarUrl } from 'client/helpers/index'

import avatarMale from 'src/assets/avatar-male.png'
import avatarFemale from 'src/assets/avatar-female.png'

type TProps = {
  customUserId?: string
  sex: Sex
  size?: 'S' | 'M' | 'L'
  onClick?: () => void
}

const UserAvatar = ({ customUserId, sex, size, onClick }: TProps) => (
  <BucketImgLoader
    size={size}
    src={getUserAvatarUrl(customUserId)}
    defaultImg={sex === Sex.Female ? avatarFemale : avatarMale}
    onClick={onClick}
  />
)

export default UserAvatar
