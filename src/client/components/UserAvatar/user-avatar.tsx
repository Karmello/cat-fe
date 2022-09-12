import { useSelector } from 'react-redux'

import { useUrlManager } from 'client/hooks'
import { State } from 'client/utils'

import BucketImgLoader from './bucket-img-loader'

type Props = {
  customUserId?: string
  size?: 'S' | 'M' | 'L'
  onClick?: () => void
}

const UserAvatar = ({ customUserId, size, onClick }: Props) => {
  const { getUserAvatarUrl, getAssetUrl } = useUrlManager()
  const { AWS_BUCKET_URL } = useSelector((state: State) => state.environment)

  return (
    <BucketImgLoader
      size={size}
      src={getUserAvatarUrl(customUserId, AWS_BUCKET_URL)}
      defaultImg={getAssetUrl('avatar-default.png')}
      onClick={onClick}
    />
  )
}

export default UserAvatar
