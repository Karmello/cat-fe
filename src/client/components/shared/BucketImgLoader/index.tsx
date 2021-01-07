import React, { useEffect, useState } from 'react'
import { Image as SemanticImage, Placeholder } from 'semantic-ui-react'

import { readFromBucket } from 'client/http/index'
import { Imgs } from 'client/helpers/index'

type TProps = {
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

const sizes = {
  S: { width: '40px', height: '40px' },
  M: { width: '100px', height: '100px' },
  L: { width: '200px', height: '200px' },
}

const BucketImgLoader = ({ src, size, defaultImg, onClick }: TProps) => {
  //
  const [blobUrl, setBlobUrl] = useState(null)

  /* istanbul ignore next */
  const loadImg = (imgSrc: string) => {
    const img = new Image()
    img.onload = () => setTimeout(() => setBlobUrl(imgSrc), 500)
    img.onerror = () => setBlobUrl(null)
    img.src = imgSrc
  }

  useEffect(() => {
    if (src) {
      if (!Imgs.get(src)) {
        setBlobUrl(null)
        readFromBucket(src).then(
          res => {
            const blob = new Blob([Buffer.from(res.data, 'binary')], { type: 'image/png' })
            const url = URL.createObjectURL(blob)
            Imgs.set(src, url)
            loadImg(url)
          },
          err => {
            fetch(defaultImg).then(res => {
              res.arrayBuffer().then(buffer => {
                const blob = new Blob([Buffer.from(buffer)], { type: 'image/png' })
                const url = URL.createObjectURL(blob)
                Imgs.set(src, url)
                loadImg(url)
              })
            })
          }
        )
      } else {
        setBlobUrl(Imgs.get(src))
      }
    }
  }, [src, defaultImg])

  const style = {
    margin: '0 auto',
    borderRadius: '50%',
    ...sizes[size],
  } as TStyle

  if (onClick) style.cursor = 'pointer'

  return src && blobUrl ? (
    <div style={style}>
      <SemanticImage circular src={blobUrl} onClick={onClick} />
    </div>
  ) : (
    <Placeholder style={style}>
      <Placeholder.Image />
    </Placeholder>
  )
}

export default BucketImgLoader
