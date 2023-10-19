import { MouseEvent } from 'react'
import classNames from 'classnames'

import styles from './app-image.module.scss'

type AppImageProps = {
  src: string
  centered?: boolean
  width?: string
  height?: string
  alt?: string
  shadow?: boolean
  rounded?: boolean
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
    onClick = null,
  } = props

  return (
    <div className={styles.appImage}>
      <img
        className={classNames(
          centered && styles.centered,
          onClick && styles.pointer,
          shadow && styles.shadow,
          rounded && styles.rounded
        )}
        src={src}
        width={width}
        height={height}
        alt={alt}
        onClick={onClick}
        style={{
          minWidth: width,
          minHeight: height,
        }}
      />
    </div>
  )
}

export default AppImage
