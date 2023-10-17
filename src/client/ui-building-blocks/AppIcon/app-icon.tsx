import { Icon, SemanticICONS } from 'client/semantic-imports'

import { IconName, FONT_SIZE, APP_ICONS, Size } from '..'

import styles from './app-icon.module.scss'

type AppIconProps = {
  name: IconName
  size?: Size
  onClick?: () => void
}

const AppIcon = (props: AppIconProps) => {
  const { name, size = 'medium', onClick = null } = props

  return (
    <Icon
      className={styles.appIcon}
      name={APP_ICONS[name] as SemanticICONS}
      onClick={onClick}
      style={{ fontSize: FONT_SIZE[size] }}
    />
  )
}

export default AppIcon
