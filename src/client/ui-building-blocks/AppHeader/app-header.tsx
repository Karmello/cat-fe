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
  ICON_MARGIN_LEFT,
  AppDivider,
} from '..'

import styles from './app-header.module.scss'

type AppHeaderProps = {
  text: string
  size?: Size
  marginBottom?: boolean | Size
  color?: TextColor
  decoration?: TextDecoration
  iconName?: IconName
  iconColor?: IconColor
  iconPopupText?: string
  dividing?: boolean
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
    marginBottom = false,
    color,
    decoration,
    iconName,
    iconColor,
    iconPopupText,
    dividing = false,
    centered = false,
    loading = false,
    disabled = false,
    highlightOnHover = false,
    rightSlot = null,
    dataTestId,
    onClick,
  } = props

  return (
    <>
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
              <div
                className={styles.iconContainer}
                style={{ marginLeft: ICON_MARGIN_LEFT[size] }}
              >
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
      {dividing && <AppDivider border size="small" />}
      {marginBottom && (
        <AppDivider size={marginBottom === true ? 'medium' : marginBottom} />
      )}
    </>
  )
}

export default AppHeader
