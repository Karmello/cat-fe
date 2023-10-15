import { Header } from 'client/semantic-imports'
import { APP_ICONS, AppIconName, Size } from 'client/utils'
import { AppParagraph, AppIcon } from 'client/ui-building-blocks'

import styles from './app-header.module.scss'

type AppHeaderProps = {
  text: string
  iconName?: AppIconName
  centered?: boolean
  underlined?: boolean
  inverted?: boolean
}

const AppHeader = (props: AppHeaderProps) => {
  const { text, iconName, centered = false, underlined = false, inverted = false } = props

  const SIZE = Size.L

  return (
    <Header
      content={
        <div className={styles.container}>
          <AppParagraph
            text={text}
            size={SIZE}
            centered={centered}
            underlined={underlined}
            inverted={inverted}
          />
          {iconName && <AppIcon name={APP_ICONS[iconName]} size={SIZE} />}
        </div>
      }
    />
  )
}

export default AppHeader
