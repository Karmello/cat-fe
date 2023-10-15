import classNames from 'classnames'

import { Button } from 'client/semantic-imports'
import { AppIconName, APP_ICONS } from 'client/utils'

import styles from './app-button.module.scss'

type AppButtonProps = {
  variant: 'primary' | 'secondary' | 'tertiary' | 'warning' | 'light'
  text?: string
  iconName?: AppIconName
  centered?: boolean
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  onClick?: (e?) => void
  type?: 'button' | 'submit' | 'reset'
  id?: string
  dataTestId?: string
  ariaLabel?: string
}

const AppButton = (props: AppButtonProps) => {
  const { variant, text, iconName, centered, fullWidth, dataTestId, ariaLabel, ...rest } =
    props

  return (
    <Button
      className={classNames(
        styles[variant],
        styles.appButton,
        centered && styles.centered
      )}
      content={text}
      icon={iconName && { name: APP_ICONS[iconName] }}
      fluid={fullWidth}
      data-testid={dataTestId}
      aria-label={ariaLabel}
      {...rest}
    />
  )
}

export default AppButton
