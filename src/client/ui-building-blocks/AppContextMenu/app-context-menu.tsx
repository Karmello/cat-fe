import { useMemo, CSSProperties } from 'react'

import { Dropdown } from 'client/semantic-imports'

import styles from './app-context-menu.module.scss'
import AppHeader from '../AppHeader/app-header'

type Props = {
  label?: string
  items: {
    label: string
    onClick: () => void
    hide?: boolean
    disabled?: boolean
  }[]
  isLoading?: boolean
  isDisabled?: boolean
  style?: CSSProperties
  pointing?:
    | 'top left'
    | 'left'
    | 'right'
    | 'bottom'
    | 'top'
    | 'top right'
    | 'bottom left'
    | 'bottom right'
}

const AppContextMenu = ({
  label,
  items,
  isLoading = false,
  isDisabled = false,
  style = {},
  pointing = 'top left',
}: Props) => {
  return useMemo(() => {
    const disabled =
      isLoading || isDisabled || !items.length || !items.some(item => !item.hide)

    return (
      <Dropdown
        data-testid="app-context-menu"
        compact
        button
        icon={label ? 'dropdown' : 'ellipsis horizontal'}
        text={label}
        pointing={pointing}
        loading={isLoading}
        disabled={disabled}
        style={{
          ...style,
          width: style.width || '42px',
        }}
        className={styles.dropdown}
      >
        <Dropdown.Menu className={styles.menu}>
          {items
            .filter(item => !item.hide)
            .map((item, i) => (
              <Dropdown.Item
                data-testid="app-context-menu-item"
                key={i}
                disabled={item.disabled}
                onClick={item.onClick}
              >
                <AppHeader text={item.label} size="small" />
              </Dropdown.Item>
            ))}
        </Dropdown.Menu>
      </Dropdown>
    )
  }, [items, isLoading, isDisabled, label, pointing, style])
}

export default AppContextMenu
