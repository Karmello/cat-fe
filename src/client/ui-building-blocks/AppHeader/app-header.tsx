import { ReactNode } from 'react'
import { Header } from 'client/semantic-imports'
import classNames from 'classnames'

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
  onIconClick?: () => void
}

const AppHeader = (props: AppHeaderProps) => {
  const {
    text,
    size = 'S3',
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
    onIconClick,
  } = props

  return (
    <>
      <Header
        className={classNames(styles.appHeader, centered && styles.centered)}
        content={
          <div className={styles.headerContent}>
            <div className={styles.paragraphContainer}>
              <AppParagraph
                isHeader
                text={text}
                size={size}
                color={color}
                decoration={decoration}
                loading={loading}
                disabled={disabled}
                highlightOnHover={highlightOnHover}
                dataTestId={dataTestId}
                onClick={onClick}
              />
            </div>
            {iconName && (
              <div
                style={{
                  marginLeft: ICON_MARGIN_LEFT[size],
                }}
              >
                <AppIcon
                  name={iconName}
                  color={iconColor}
                  size={size}
                  popupText={iconPopupText}
                  onClick={onIconClick}
                  pointer={Boolean(onIconClick)}
                />
              </div>
            )}
            {rightSlot && <div className={styles.rightSlot}>{rightSlot}</div>}
          </div>
        }
      />
      {dividing && <AppDivider border size="S2" />}
      {marginBottom && <AppDivider size={marginBottom === true ? 'S3' : marginBottom} />}
    </>
  )
}

export default AppHeader
