import { AppBlobImage, AppPopup, Size } from 'client/ui-building-blocks'
import { getUserAvatarUrl, getAssetUrl } from 'client/services'
import { useEnvContext } from 'client/hooks'

type Props = {
  userId: string
  size?: Size
  rounded?: boolean
  popupContent?: string
  hideIfAdmin?: boolean
  asProfileLink?: boolean
  onClick?: () => void
}

const UserAvatar = ({
  userId,
  size = 'medium',
  rounded = true,
  popupContent,
  hideIfAdmin = false,
  asProfileLink = true,
  onClick,
}: Props) => {
  const { awsBucketUrl, adminUserId } = useEnvContext()

  if (hideIfAdmin && userId === adminUserId) {
    return null
  }

  return (
    <AppPopup text={popupContent}>
      <AppBlobImage
        size={size}
        rounded={rounded}
        src={getUserAvatarUrl(awsBucketUrl, userId)}
        defaultImg={getAssetUrl('avatar-default.png')}
        onClick={asProfileLink ? onClick : undefined}
      />
    </AppPopup>
  )
}

export default UserAvatar
