import { useSelector } from 'react-redux'
import { Popup } from 'semantic-ui-react'

import { useUrlManager } from 'client/hooks'
import { State } from 'client/utils'

import BucketImgLoader from './BuckerImgLoader/bucket-img-loader'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  size?: 'S' | 'M' | 'L'
  customUserId?: string
  popupContent?: string
  onClick?: () => void
}

const UserAvatar = ({ size, customUserId, popupContent, onClick }: Props) => {
  const { getUserAvatarUrl, getAssetUrl } = useUrlManager()
  const { AWS_BUCKET_URL } = useSelector((state: State) => state.environment)

  const Base = (
    <BucketImgLoader
      size={size}
      src={getUserAvatarUrl(customUserId, AWS_BUCKET_URL)}
      defaultImg={getAssetUrl('avatar-default.png')}
      onClick={onClick}
    />
  )

  if (popupContent) {
    return (
      <Popup
        key={customUserId}
        content={popupContent}
        position="top center"
        mouseEnterDelay={0}
        mouseLeaveDelay={0}
        trigger={<div>{Base}</div>}
        inverted
        className={globalStyles.popup}
      />
    )
  }

  return Base
}

export default UserAvatar
