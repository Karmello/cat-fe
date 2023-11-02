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
  AppDivider,
} from '..'

import { Theme } from 'client/utils'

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
  theme?: Theme
  dataTestId?: string
  onClick?: (e) => void
  onIconClick?: () => void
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
    theme,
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
                text={text}
                size={size}
                color={color}
                decoration={decoration}
                loading={loading}
                disabled={disabled}
                highlightOnHover={highlightOnHover}
                theme={theme}
                dataTestId={dataTestId}
                onClick={onClick}
              />
            </div>
            {iconName && (
              <div>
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
            {!loading && rightSlot && <div className={styles.rightSlot}>{rightSlot}</div>}
          </div>
        }
      />
      {dividing && <AppDivider border size="xsmall" />}
      {marginBottom && (
        <AppDivider size={marginBottom === true ? 'medium' : marginBottom} />
      )}
    </>
  )
}

export default AppHeader
