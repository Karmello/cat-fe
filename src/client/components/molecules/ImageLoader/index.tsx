import React from 'react'
import { Avatar } from '@material-ui/core'

type TProps = {
  src: string
  size?: 'S' | 'M' | 'L'
}

const sizes = {
  S: { width: '40px', height: '40px' },
  M: { width: '100px', height: '100px' },
  L: { width: '200px', height: '200px' },
}

const ImageLoader = ({ src, size }: TProps) => {
  //
  const style = size ? sizes[size] : {}
  const img = new Image()
  img.src = src

  return <Avatar src={src} style={style} />
}

export default ImageLoader
