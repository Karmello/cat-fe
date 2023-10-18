import classNames from 'classnames'

import styles from './app-image.module.scss'

type AppImageProps = {
  src: string
  centered?: boolean
  width?: string
  height?: string
  alt?: string
  pointer?: boolean
  onClick?: () => void
}

const AppImage = (props: AppImageProps) => {
  const {
    src,
    centered = false,
    width,
    height,
    alt = '',
    pointer = false,
    onClick = null,
  } = props

  return (
    <img
      className={classNames(centered && styles.centered, pointer && styles.pointer)}
      src={src}
      width={width}
      height={height}
      alt={alt}
      onClick={onClick}
    />
  )
}

export default AppImage
