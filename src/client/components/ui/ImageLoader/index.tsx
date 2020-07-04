import React from 'react'
import { Avatar } from '@material-ui/core'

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

const ImageLoader = ({ src, size, onClick }: TProps) => {
  //
  let style = {} as TStyle
  if (size) style = { ...sizes[size] }
  if (onClick) style.cursor = 'pointer'

  const img = new Image()
  img.src = src

  return <Avatar src={src} style={style} onClick={onClick} />
}

export default ImageLoader
