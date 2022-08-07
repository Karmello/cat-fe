import { useUrlManager } from 'client/hooks'

import BucketImgLoader from './bucket-img-loader'

type Props = {
  customUserId?: string
  size?: 'S' | 'M' | 'L'
  onClick?: () => void
}

const UserAvatar = ({ customUserId, size, onClick }: Props) => {
  const { getUserAvatarUrl, getAssetUrl } = useUrlManager()

  return (
    <BucketImgLoader
      size={size}
      src={getUserAvatarUrl(customUserId)}
      defaultImg={getAssetUrl('avatar-default.png')}
      onClick={onClick}
    />
  )
}

export default UserAvatar
