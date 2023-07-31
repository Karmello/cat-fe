import { useMemo, CSSProperties } from 'react'
import { Dropdown, Icon, Header, SemanticICONS, SemanticCOLORS } from 'semantic-ui-react'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './context-menu.module.scss'

type Props = {
  label?: string
  items: {
    label: string
    icon: {
      name: SemanticICONS
      color: SemanticCOLORS
    }
    onClick: () => void
    hide?: boolean
  }[]
  isLoading?: boolean
  isDisabled?: boolean
  style?: CSSProperties
}

const ContextMenu = ({
  label,
  items = [],
  isLoading = false,
  isDisabled = false,
  style = {},
}: Props) => {
  return useMemo(() => {
    const disabled =
      isLoading || isDisabled || !items.length || !items.some(item => !item.hide)

    return (
      <Dropdown
        compact
        button
        icon={label ? 'dropdown' : 'ellipsis horizontal'}
        text={label}
        pointing="top left"
        loading={isLoading}
        disabled={disabled}
        style={{
          ...style,
          width: style.width || '42px',
        }}
        className={styles.dropdown}
      >
        <Dropdown.Menu>
          {items
            .filter(item => !item.hide)
            .map((item, i) => (
              <Dropdown.Item key={i} onClick={item.onClick}>
                <Header
                  as="h5"
                  icon={<Icon {...item.icon} className={globalStyles.icon} />}
                  content={item.label}
                  className={styles.menuItemText}
                />
              </Dropdown.Item>
            ))}
        </Dropdown.Menu>
      </Dropdown>
    )
  }, [items, isLoading, isDisabled, label, style])
}

export default ContextMenu
