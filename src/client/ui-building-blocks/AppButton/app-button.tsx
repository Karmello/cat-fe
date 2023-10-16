import classNames from 'classnames'

import { Button } from 'client/semantic-imports'

import { IconName, APP_ICONS, Size, FONT_SIZE } from '..'

import styles from './app-button.module.scss'

type AppButtonProps = {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'warning' | 'light'
  text?: string
  size?: Size
  iconName?: IconName
  href?: string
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
  const {
    variant = 'primary',
    text,
    size = 'medium',
    iconName,
    href,
    centered,
    fullWidth,
    dataTestId,
    ariaLabel,
    ...rest
  } = props

  const Btn = () => (
    <Button
      className={classNames(
        styles[variant],
        styles[size],
        styles.appButton,
        centered && styles.centered
      )}
      content={text}
      icon={iconName && { name: APP_ICONS[iconName] }}
      fluid={fullWidth}
      data-testid={dataTestId}
      aria-label={ariaLabel}
      {...rest}
      style={{ fontSize: FONT_SIZE[size] }}
    />
  )

  if (href) {
    return (
      <a href={href}>
        <Btn />
      </a>
    )
  } else {
    return <Btn />
  }
}

export default AppButton
