import { AxiosResponse } from 'axios'

import { getStore } from 'client/store'

export default () => {
  const getUserAvatarUrl = (userId: string): string => {
    const store = getStore()
    if (userId && store) {
      const state = store.getState()
      return `${state.environment.AWS_BUCKET_URL}/users/${userId}/avatar.png`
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
    getUserAvatarUrl,
    getAssetUrl,
    imgResToBlobUrl,
  }
}
