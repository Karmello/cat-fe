import { Icon, SemanticICONS } from 'client/semantic-imports'
import { AppIconName } from 'client/utils'

import styles from './app-icon.module.scss'

type AppIconProps = {
  name: AppIconName
}

const AppIcon = (props: AppIconProps) => {
  const { name } = props

  return <Icon className={styles.appIcon} name={name as SemanticICONS} />
}

export default AppIcon
