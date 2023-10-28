import classNames from 'classnames'

import { Button } from 'client/semantic-imports'

import { IconName, APP_ICONS, Size, PARAGRAPH, ButtonVariant, ButtonType } from '..'

import styles from './app-button.module.scss'
import './app-button.scss'

type AppButtonProps = {
  variant?: ButtonVariant
  text?: string
  size?: Size
  iconName?: IconName
  href?: string
  centered?: boolean
  aligned?: boolean
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  onClick?: (e?) => void
  type?: ButtonType
  id?: string
  dataTestId?: string
  ariaLabel?: string
}

const AppButton = (props: AppButtonProps) => {
  const {
    variant = 'primary',
    text,
    size = 'S3',
    iconName,
    href,
    centered = false,
    aligned = false,
    fullWidth = false,
    dataTestId,
    ariaLabel,
    ...rest
  } = props

  const Btn = () => (
    <Button
      className={classNames(
        'appButton',
        styles[variant],
        styles[size],
        styles.appButton,
        centered && styles.centered,
        aligned && styles.aligned
      )}
      content={text}
      icon={iconName && { name: APP_ICONS[iconName] }}
      fluid={fullWidth}
      data-testid={dataTestId}
      aria-label={ariaLabel}
      {...rest}
      style={{ fontSize: PARAGRAPH.FONT_SIZE[size] }}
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
