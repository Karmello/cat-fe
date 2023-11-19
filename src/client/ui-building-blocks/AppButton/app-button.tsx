import classNames from 'classnames'

import { Button } from 'client/semantic-imports'

import { IconName, Size, ButtonVariant, ButtonType, Position, AppIcon } from '..'

import styles from './app-button.module.scss'
import classes from '../classes.module.scss'

type AppButtonProps = {
  variant?: ButtonVariant
  text?: string
  size?: Size
  iconName?: IconName
  href?: string
  position?: Position
  iconPosition?: 'left' | 'right'
  textLeft?: boolean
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
    size = 'medium',
    iconName,
    href,
    position = 'left',
    iconPosition = 'left',
    textLeft = false,
    fullWidth = false,
    dataTestId,
    ariaLabel,
    ...rest
  } = props

  const Btn = () => (
    <div className={classes[position]}>
      <Button
        className={classNames(
          styles.appButton,
          styles[variant],
          styles[size],
          classes[position],
          textLeft && classes.textLeft,
          iconPosition === 'right' && styles.iconRight
        )}
        content={text}
        icon={
          iconName && (
            <span
              style={{
                visibility: rest.loading ? 'hidden' : 'visible',
                [iconPosition === 'right' ? 'marginLeft' : 'marginRight']: text
                  ? '10px'
                  : '0px',
              }}
            >
              <AppIcon name={iconName} circular={false} size={size} />
            </span>
          )
        }
        fluid={fullWidth}
        data-testid={dataTestId}
        aria-label={ariaLabel}
        {...rest}
      />
    </div>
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
