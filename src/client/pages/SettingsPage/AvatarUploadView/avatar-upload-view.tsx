import { AvatarCreator, useMakeRequest } from '@karmello/wa-bb'
import { useSnackBar } from '@karmello/ui-bb'

import { ApiUrlPath, X_AUTH_TOKEN } from 'cat-shared/utils'
import { getAssetUrl, getLocalAuthUser, getUserAvatarUrl } from 'client/services'
import { useEnvContext } from 'client/hooks'

export type AvatarUploadViewProps = {
  userId: string
}

export const AvatarUploadView = ({ userId }: AvatarUploadViewProps) => {
  const { awsBucketUrl } = useEnvContext()

  const { displaySuccess } = useSnackBar()
  const { makeRequest, isRequestPending } = useMakeRequest()

  const defaultAvatarSrc = getAssetUrl('avatar-default.png')
  const avatarSrc = getUserAvatarUrl(awsBucketUrl, userId)

  const { token } = getLocalAuthUser()

  return (
    <AvatarCreator
      imgSize={250}
      defaultAvatarSrc={defaultAvatarSrc}
      avatarSrc={avatarSrc}
      accept=".png,.jpg,.jpeg"
      handleUpload={imageBase64 => {
        return makeRequest({
          url: `/api${ApiUrlPath.UpdateAvatar}`,
          method: 'POST',
          headers: { [X_AUTH_TOKEN]: token },
          body: { _id: userId, data: imageBase64 },
        })
      }}
      onSuccess={async res => {
        const body = await res.json()
        displaySuccess(body.success)
      }}
      loading={isRequestPending}
    />
  )
}
