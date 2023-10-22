import { ReactNode } from 'react'
import { Header } from 'client/semantic-imports'

import {
  IconName,
  AppParagraph,
  AppIcon,
  TextColor,
  TextDecoration,
  Size,
  IconColor,
} from '..'

import styles from './app-header.module.scss'

type AppHeaderProps = {
  text: string
  size?: Size
  color?: TextColor
  decoration?: TextDecoration
  iconName?: IconName
  iconColor?: IconColor
  iconPopupText?: string
  centered?: boolean
  loading?: boolean
  disabled?: boolean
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
    iconColor,
    iconPopupText,
    centered = false,
    loading = false,
    disabled = false,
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
          <AppParagraph
            text={text}
            size={size}
            color={color}
            decoration={decoration}
            centered={centered}
            loading={loading}
            disabled={disabled}
            highlightOnHover={highlightOnHover}
            dataTestId={dataTestId}
            onClick={onClick}
          />
          {iconName && (
            <div className={styles.iconContainer}>
              <AppIcon
                name={iconName}
                color={iconColor}
                size={size}
                popupText={iconPopupText}
              />
            </div>
          )}
          {rightSlot && <div className={styles.rightSlot}>{rightSlot}</div>}
        </div>
      }
    />
  )
}

export default AppHeader
