import { Header } from 'client/semantic-imports'

import {
  AppIconName,
  AppParagraph,
  AppIcon,
  APP_ICONS,
  TextColor,
  TextDecoration,
  Size,
} from '..'

import styles from './app-header.module.scss'

type AppHeaderProps = {
  text: string
  size?: keyof typeof Size
  color?: keyof typeof TextColor
  decoration?: keyof typeof TextDecoration
  iconName?: AppIconName
  centered?: boolean
  highlightOnHover?: boolean
  dataTestId?: string
  onClick?: (e) => void
}

const AppHeader = (props: AppHeaderProps) => {
  const {
    text,
    size = Size.L,
    color,
    decoration,
    iconName,
    centered = false,
    highlightOnHover = false,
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
            color={color}
            decoration={decoration}
            centered={centered}
            highlightOnHover={highlightOnHover}
            dataTestId={dataTestId}
            onClick={onClick}
          />
          {iconName && (
            <div style={{ marginLeft: '15px' }}>
              <AppIcon name={APP_ICONS[iconName as string]} size={size} />
            </div>
          )}
        </div>
      }
    />
  )
}

export default AppHeader
