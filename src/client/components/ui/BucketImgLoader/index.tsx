import React, { useEffect, useState } from 'react'
import { Avatar } from '@material-ui/core'

import { readFromBucket } from 'client/http/index'
import { Imgs } from 'client/helpers/index'

type TProps = {
  src: string
  size?: 'S' | 'M' | 'L'
  onClick?: () => void
}

type TStyle = {
  width?: string
  height?: string
  cursor?: string
}

const sizes = {
  S: { width: '40px', height: '40px' },
  M: { width: '100px', height: '100px' },
  L: { width: '200px', height: '200px' },
}

const BucketImgLoader = ({ src, size, onClick }: TProps) => {
  //
  const [blobUrl, setBlobUrl] = useState(null)

  const loadImg = (blobUrl: string) => {
    const img = new Image()
    img.onload = () => setTimeout(() => setBlobUrl(blobUrl), 500)
    img.src = blobUrl
  }

  useEffect(() => {
    if (!Imgs.get(src)) {
      setBlobUrl(null)
      readFromBucket(src).then(res => {
        const blob = new Blob([Buffer.from(res.data, 'binary')], { type: 'image/png' })
        const url = URL.createObjectURL(blob)
        Imgs.set(src, url)
        loadImg(url)
      })
    } else {
      setBlobUrl(Imgs.get(src))
    }
  }, [src])

  let style = {} as TStyle
  if (size) style = { ...sizes[size] }
  if (onClick) style.cursor = 'pointer'

  return blobUrl ? (
    <Avatar style={style} src={blobUrl} onClick={onClick} />
  ) : (
    <Avatar style={style} />
  )
}

export default BucketImgLoader
