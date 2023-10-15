import { Button } from 'client/semantic-imports'
import { AppIcon, APP_ICONS } from 'client/utils'

import styles from './app-button.module.scss'

type AppButtonProps = {
  variant: 'primary' | 'secondary' | 'tertiary' | 'warning' | 'light'
  text?: string
  iconName?: AppIcon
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
  const { variant, text, iconName, fullWidth, dataTestId, ariaLabel, ...rest } = props

  return (
    <Button
      className={styles[variant]}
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
