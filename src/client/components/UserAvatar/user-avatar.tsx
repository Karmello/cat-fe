import { useApiDataMapper } from 'client/hooks'

import BucketImgLoader from './bucket-img-loader'

type Props = {
  customUserId?: string
  size?: 'S' | 'M' | 'L'
  onClick?: () => void
}

const UserAvatar = ({ customUserId, size, onClick }: Props) => {
  const avatarDefault = require('client/assets/avatar-default.png')

  const { getUserAvatarUrl } = useApiDataMapper()

  return (
    <BucketImgLoader
      size={size}
      src={getUserAvatarUrl(customUserId)}
      defaultImg={avatarDefault}
      onClick={onClick}
    />
  )
}

export default UserAvatar
