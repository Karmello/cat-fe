import classNames from 'classnames'

import { AppIcon, IconName, ButtonVariant } from 'client/ui-building-blocks'

import styles from './app-chip.module.scss'

type AppChipProps = {
  text?: string
  variant?: ButtonVariant
  iconName?: IconName
  centered?: boolean
  onIconClick?: () => void
}

const AppChip = (props: AppChipProps) => {
  const {
    text = '',
    variant = 'success',
    iconName,
    centered = false,
    onIconClick = null,
  } = props

  return (
    <div className={styles.content}>
      {text ? <div>{text}</div> : null}
      {iconName && (
        <AppIcon
          name={iconName}
          size="small"
          onClick={onIconClick}
          pointer={Boolean(onIconClick)}
        />
      )}
    </div>
  )
}

export default AppChip
