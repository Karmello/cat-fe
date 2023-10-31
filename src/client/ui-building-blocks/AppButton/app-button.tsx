import classNames from 'classnames'

import { Button } from 'client/semantic-imports'

import { IconName, APP_ICONS, Size, PARAGRAPH, ButtonVariant, ButtonType } from '..'

import styles from './app-button.module.scss'
import classes from '../classes.module.scss'

type AppButtonProps = {
  variant?: ButtonVariant
  text?: string
  size?: Size
  iconName?: IconName
  href?: string
  centered?: boolean
  textLeftAligned?: boolean
  fullWidth?: boolean
  dataTestId?: string
  ariaLabel?: string
  // native
  id?: string
  type?: ButtonType
  disabled?: boolean
  loading?: boolean
  onClick?: (e?) => void
}

const AppButton = (props: AppButtonProps) => {
  const {
    variant = 'filled',
    text,
    size = 'S3',
    iconName,
    href,
    centered = false,
    textLeftAligned = false,
    fullWidth = false,
    dataTestId,
    ariaLabel,
    ...rest
  } = props

  const Btn = () => (
    <Button
      className={classNames(
        styles.appButton,
        styles[variant],
        styles[size],
        centered && classes.centeredItem,
        textLeftAligned && classes.textLeftAligned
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
      <a href={href} target="_blank" rel="noreferrer">
        <Btn />
      </a>
    )
  } else {
    return <Btn />
  }
}

export default AppButton
