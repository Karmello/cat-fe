import classNames from 'classnames'

import { Icon, SemanticICONS } from 'client/semantic-imports'

import { IconName, ICON_SIZE, APP_ICONS, Size } from '..'

import styles from './app-icon.module.scss'

type AppIconProps = {
  name: IconName
  size?: Size
  centered?: boolean
  onClick?: () => void
}

const AppIcon = (props: AppIconProps) => {
  const { name, size = 'medium', centered = false, onClick = null } = props

  return (
    <Icon
      className={classNames(styles.appIcon, centered && styles.centered)}
      name={APP_ICONS[name] as SemanticICONS}
      onClick={onClick}
      style={{ fontSize: ICON_SIZE[size] }}
    />
  )
}

export default AppIcon
