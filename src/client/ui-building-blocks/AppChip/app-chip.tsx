import classNames from 'classnames'

import { Label } from 'client/semantic-imports'
import { AppIcon, FONT_SIZE, IconName, Size } from 'client/ui-building-blocks'

import styles from './app-chip.module.scss'

type AppChipProps = {
  text: string
  size?: Size
  iconName?: IconName
  centered?: boolean
  onIconClick?: () => void
}

const AppChip = (props: AppChipProps) => {
  const { text, size = 'medium', iconName, centered = false, onIconClick = null } = props

  return (
    <Label
      className={classNames(styles.appChip, centered && styles.centered, styles[size])}
      content={
        <div className={styles.content}>
          <div>{text}</div>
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
      style={{ fontSize: FONT_SIZE[size] }}
    />
  )
}

export default AppChip
