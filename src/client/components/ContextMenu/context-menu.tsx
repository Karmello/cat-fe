import { useMemo, CSSProperties } from 'react'
import { Dropdown, Icon, SemanticICONS, SemanticCOLORS } from 'semantic-ui-react'

const menuItemLabelStyle = { position: 'relative', left: '-5px' } as CSSProperties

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
        pointing="top right"
        loading={isLoading}
        disabled={disabled}
        style={{
          margin: 0,
          ...style,
          width: style.width || '42px',
        }}
      >
        <Dropdown.Menu>
          {items
            .filter(item => !item.hide)
            .map((item, i) => (
              <Dropdown.Item key={i} onClick={item.onClick}>
                <Icon {...item.icon} />
                <b style={menuItemLabelStyle}>{item.label}</b>
              </Dropdown.Item>
            ))}
        </Dropdown.Menu>
      </Dropdown>
    )
  }, [items, isLoading, isDisabled, label, style])
}

export default ContextMenu
