import { Popup } from 'client/semantic-imports'

import { getUserAvatarUrl, getAssetUrl } from 'client/services'
import { useEnvContext } from 'client/hooks'
import { BucketImgLoader, Size } from 'client/ui-building-blocks'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  userId: string
  size?: keyof typeof Size
  popupContent?: string
  onClick?: () => void
}

const UserAvatar = ({ userId, size = Size.M, popupContent, onClick }: Props) => {
  const { awsBucketUrl } = useEnvContext()

  const Base = (
    <BucketImgLoader
      size={size}
      src={getUserAvatarUrl(awsBucketUrl, userId)}
      defaultImg={getAssetUrl('avatar-default.png')}
      onClick={onClick}
    />
  )

  if (popupContent) {
    return (
      <Popup
        key={userId}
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
