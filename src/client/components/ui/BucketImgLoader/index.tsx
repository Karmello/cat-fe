import React, { useEffect, useState } from 'react'
import { Avatar } from '@material-ui/core'

import { bucket } from 'client/http/index'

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

const imgs = {}

const BucketImgLoader = ({ src, size, onClick }: TProps) => {
  //
  const [img, setImg] = useState(null)

  useEffect(() => {
    if (!imgs[src]) {
      bucket(src).then(res => {
        const base64 = `data:image/png;base64,${Buffer.from(res.data, 'binary').toString('base64')}`
        imgs[src] = base64
        setImg(base64)
      })
    } else {
      setImg(imgs[src])
    }
  }, [src])

  let style = {} as TStyle
  if (size) style = { ...sizes[size] }
  if (onClick) style.cursor = 'pointer'

  return img ? <Avatar style={style} src={img} onClick={onClick} /> : <Avatar style={style} />
}

export default BucketImgLoader
