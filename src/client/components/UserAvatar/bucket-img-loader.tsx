import React, { useEffect, useState } from 'react'
import { Image as SemanticImage } from 'semantic-ui-react'

import { AVATAR_DISPLAY_SIZE } from 'client/utils'
import { readFromBucket } from 'client/http'
import { Imgs } from 'client/helpers'

type Props = {
  src: string
  size?: 'S' | 'M' | 'L'
  defaultImg?: string
  onClick?: () => void
}

type TStyle = {
  margin: string
  borderRadius: string
  width: string
  height: string
  cursor: string
}

const BucketImgLoader = ({ src, size, defaultImg, onClick }: Props) => {
  //
  const [blobUrl, setBlobUrl] = useState(null)

  const loadImg = (imgSrc: string) => {
    const img = new Image()
    img.onload = () => setTimeout(() => setBlobUrl(imgSrc), 500)
    img.onerror = () => setBlobUrl(null)
    img.src = imgSrc
  }

  useEffect(() => {
    if (src) {
      const blobToSet = Imgs.get(src)
      if (blobToSet === undefined) {
        setBlobUrl(null)
        readFromBucket(src).then(
          res => {
            const blob = new Blob([Buffer.from(res.data, 'binary')], {
              type: 'image/png',
            })
            const url = URL.createObjectURL(blob)
            Imgs.set(src, url)
            loadImg(url)
          },
          () => Imgs.set(src, null)
        )
      } else {
        setBlobUrl(blobToSet)
      }
    }
  }, [src, defaultImg])

  const style = {
    margin: '0 auto',
    borderRadius: '50%',
    ...AVATAR_DISPLAY_SIZE[size],
  } as TStyle

  if (onClick) style.cursor = 'pointer'

  return src && blobUrl ? (
    <div style={style}>
      <SemanticImage
        circular
        src={blobUrl}
        onClick={e => {
          e.stopPropagation()
          onClick()
        }}
      />
    </div>
  ) : (
    <div style={style}>
      <SemanticImage
        circular
        src={defaultImg}
        onClick={e => {
          e.stopPropagation()
          onClick()
        }}
      />
    </div>
  )
}

export default BucketImgLoader
