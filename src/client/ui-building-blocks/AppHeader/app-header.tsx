import { Header } from 'client/semantic-imports'
import { APP_ICONS, AppIconName, Size } from 'client/utils'
import { AppParagraph, AppIcon } from 'client/ui-building-blocks'

import styles from './app-header.module.scss'

type AppHeaderProps = {
  text: string
  size?: keyof typeof Size
  iconName?: AppIconName
  centered?: boolean
  underlined?: boolean
  inverted?: boolean
  lineThrough?: boolean
  dataTestId?: string
  onClick?: (e) => void
}

const AppHeader = (props: AppHeaderProps) => {
  const {
    text,
    size = Size.L,
    iconName,
    centered = false,
    underlined = false,
    inverted = false,
    lineThrough = false,
    dataTestId,
    onClick,
  } = props

  return (
    <Header
      style={{ margin: 0 }}
      content={
        <div className={styles.container}>
          <AppParagraph
            text={text}
            size={size}
            centered={centered}
            underlined={underlined}
            inverted={inverted}
            lineThrough={lineThrough}
            dataTestId={dataTestId}
            onClick={onClick}
          />
          {iconName && <AppIcon name={APP_ICONS[iconName]} size={size} />}
        </div>
      }
    />
  )
}

export default AppHeader
