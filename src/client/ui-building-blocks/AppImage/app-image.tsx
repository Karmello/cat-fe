import { MouseEvent } from 'react'
import classNames from 'classnames'

import { AppPlaceHolder } from 'client/ui-building-blocks'

import styles from './app-image.module.scss'

type AppImageProps = {
  src: string
  centered?: boolean
  width?: string
  height?: string
  alt?: string
  shadow?: boolean
  rounded?: boolean
  loading?: boolean
  onClick?: (e: MouseEvent<HTMLImageElement>) => void
}

const AppImage = (props: AppImageProps) => {
  const {
    src,
    centered = false,
    width,
    height,
    alt = '',
    shadow = false,
    rounded = false,
    loading = false,
    onClick = null,
  } = props

  return (
    <AppPlaceHolder width={width} loading={loading}>
      <img
        className={classNames(
          styles.appImage,
          centered && styles.centered,
          onClick && styles.pointer,
          shadow && styles.shadow,
          rounded && styles.rounded
        )}
        src={src}
        height={height}
        alt={alt}
        onClick={onClick}
        style={{
          minHeight: height,
        }}
      />
    </AppPlaceHolder>
  )
}

export default AppImage
