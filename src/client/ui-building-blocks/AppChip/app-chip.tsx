import classNames from 'classnames'

import { Label } from 'client/semantic-imports'
import {
  AppIcon,
  PARAGRAPH,
  IconName,
  Size,
  ButtonVariant,
} from 'client/ui-building-blocks'

import styles from './app-chip.module.scss'
import classes from '../classes.module.scss'

type AppChipProps = {
  text?: string
  variant?: ButtonVariant
  size?: Size
  iconName?: IconName
  centered?: boolean
  onIconClick?: () => void
}

const AppChip = (props: AppChipProps) => {
  const {
    text = '',
    variant = 'filled',
    size = 'S3',
    iconName,
    centered = false,
    onIconClick = null,
  } = props

  return (
    <Label
      className={classNames(
        styles.appChip,
        centered && classes.centeredItem,
        styles[variant],
        styles[size]
      )}
      content={
        <div className={styles.content}>
          {text ? <div>{text}</div> : null}
          {iconName && (
            <div>
              <AppIcon
                name={iconName}
                size={size}
                onClick={onIconClick}
                pointer={Boolean(onIconClick)}
              />
            </div>
          )}
        </div>
      }
      style={{ fontSize: PARAGRAPH.FONT_SIZE[size] }}
    />
  )
}

export default AppChip
