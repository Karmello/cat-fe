import { AxiosResponse } from 'axios'

import { IUser } from 'atw-shared/utils'
import { COUNTRY_FLAG_SIZE } from 'client/utils'

export default () => {
  const getCountryFlagUrl = (user: IUser) => {
    if (!user) return null
    return `https://flagsapi.com/${user.country}/shiny/${COUNTRY_FLAG_SIZE}.png`
  }

  const getUserAvatarUrl = (userId: string, awsBucketUrl: string): string => {
    if (userId) {
      return `${awsBucketUrl}/users/${userId}/avatar.png`
    }
    return ''
  }

  const getAssetUrl = (filename: string): string => {
    return `https://atw-fe-assets.s3.eu-central-1.amazonaws.com/${filename}`
  }

  const imgResToBlobUrl = (res: AxiosResponse): string => {
    const blob = new Blob([Buffer.from(res.data, 'binary')], {
      type: 'image/png',
    })
    return URL.createObjectURL(blob)
  }

  return {
    getCountryFlagUrl,
    getUserAvatarUrl,
    getAssetUrl,
    imgResToBlobUrl,
  }
}
