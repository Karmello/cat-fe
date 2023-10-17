import { ReactNode } from 'react'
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
  rightSlot?: ReactNode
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
    rightSlot = null,
    dataTestId,
    onClick,
  } = props

  return (
    <Header
      style={{ margin: 0 }}
      content={
        <div className={styles.container}>
          {iconName && (
            <div className={styles.iconContainer}>
              <AppIcon name={iconName} size={size} />
            </div>
          )}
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
          {rightSlot && <div className={styles.rightSlot}>{rightSlot}</div>}
        </div>
      }
    />
  )
}

export default AppHeader
