import classNames from 'classnames'

import { IconName, Size, IconVariant } from '..'

import styles from './app-icon.module.scss'

export type AppIconProps = {
  name: IconName
  variant?: IconVariant
  size?: Size
  disabled?: boolean
  inverted?: boolean
  pointer?: boolean
  popupText?: string
  onClick?: () => void
}

const AppIcon = (props: AppIconProps) => {
  const {
    name,
    variant = 'success',
    size = 'medium',
    disabled = false,
    inverted = false,
    pointer = false,
    popupText = '',
    onClick = null,
  } = props

  const IconComponent = () => null

  if (!popupText) {
    return <IconComponent />
  } else {
    return <IconComponent />
  }
}

export default AppIcon
