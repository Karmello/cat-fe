import { ReactNode } from 'react'
import { Header } from 'client/semantic-imports'
import classNames from 'classnames'

import { AppParagraph, AppIcon, TextColor, TextDecoration, Size, AppDivider } from '..'

import { Theme } from 'client/utils'

import { AppIconProps } from '../AppIcon/app-icon'

import styles from './app-header.module.scss'

type AppHeaderProps = {
  text: string
  size?: Size
  marginBottom?: boolean | Size
  color?: TextColor
  decoration?: TextDecoration
  dividing?: boolean
  centered?: boolean
  loading?: boolean
  disabled?: boolean
  highlightOnHover?: boolean
  rightSlot?: ReactNode
  theme?: Theme
  dataTestId?: string
  onClick?: (e) => void
  iconProps?: AppIconProps & { position?: 'left' | 'right' }
}

const AppHeader = (props: AppHeaderProps) => {
  const {
    text,
    size = 'medium',
    marginBottom = false,
    color,
    decoration,
    dividing = false,
    centered = false,
    loading = false,
    disabled = false,
    highlightOnHover = false,
    rightSlot = null,
    theme,
    dataTestId,
    onClick,
    iconProps,
  } = props

  const Icon = () => {
    if (!iconProps?.name) {
      return null
    }
    return (
      <div className={styles.iconContainer}>
        <AppIcon
          {...iconProps}
          size={iconProps.size || size}
          pointer={Boolean(iconProps.onClick)}
        />
      </div>
    )
  }

  return (
    <>
      <Header
        className={classNames(
          styles.appHeader,
          iconProps && styles[iconProps.position || 'left'],
          centered && styles.centered
        )}
        content={
          <div className={styles.headerContent}>
            {iconProps && [undefined, 'left'].includes(iconProps.position) ? (
              <Icon />
            ) : null}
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
            {iconProps?.position === 'right' ? <Icon /> : null}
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
