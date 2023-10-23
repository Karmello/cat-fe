import classNames from 'classnames'

import { Icon, SemanticICONS } from 'client/semantic-imports'

import { IconName, ICON_SIZE, APP_ICONS, Size, AppPopup, IconColor } from '..'

import styles from './app-icon.module.scss'
import './app-icon.scss'

type AppIconProps = {
  name: IconName
  size?: Size
  color?: IconColor
  centered?: boolean
  disabled?: boolean
  pointer?: boolean
  popupText?: string
  onClick?: () => void
}

const AppIcon = (props: AppIconProps) => {
  const {
    name,
    size = 'medium',
    color,
    centered = false,
    disabled = false,
    pointer = false,
    popupText = '',
    onClick = null,
  } = props

  const IconComponent = () => (
    <div className="appIcon">
      <Icon
        className={classNames(
          styles.appIcon,
          centered && styles.centered,
          disabled && styles.disabled,
          pointer && !disabled && styles.pointer,
          !color && styles.defaultColor
        )}
        name={APP_ICONS[name] as SemanticICONS}
        onClick={!disabled ? onClick : null}
        color={color}
        size="large"
        style={{ fontSize: ICON_SIZE[size] }}
      />
    </div>
  )

  if (!popupText) {
    return <IconComponent />
  } else {
    return (
      <AppPopup text={popupText}>
        <IconComponent />
      </AppPopup>
    )
  }
}

export default AppIcon
