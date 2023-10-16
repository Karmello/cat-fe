import { Header } from 'client/semantic-imports'

import { IconName, AppParagraph, AppIcon, TextColor, TextDecoration, Size } from '..'

import styles from './app-header.module.scss'

type AppHeaderProps = {
  text: string
  size?: Size
  color?: TextColor
  decoration?: TextDecoration
  iconName?: IconName
  centered?: boolean
  highlightOnHover?: boolean
  dataTestId?: string
  onClick?: (e) => void
}

const AppHeader = (props: AppHeaderProps) => {
  const {
    text,
    size = 'medium',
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
              <AppIcon name={iconName} size={size} />
            </div>
          )}
        </div>
      }
    />
  )
}

export default AppHeader
