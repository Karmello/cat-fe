import { Icon, SemanticICONS } from 'client/semantic-imports'
import { AppIconName, FONT_SIZE, Size } from 'client/utils'

import styles from './app-icon.module.scss'

type AppIconProps = {
  name: AppIconName
  size?: keyof typeof Size
}

const AppIcon = (props: AppIconProps) => {
  const { name, size = Size.M } = props

  return (
    <Icon
      className={styles.appIcon}
      name={name as SemanticICONS}
      style={{ fontSize: FONT_SIZE[size] }}
    />
  )
}

export default AppIcon
