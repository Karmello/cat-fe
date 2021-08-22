import React from 'react'
import { Dropdown, Icon, SemanticICONS, SemanticCOLORS } from 'semantic-ui-react'

type TProps = {
  label: string
  isLoading: boolean
  isDisabled: boolean
  items: {
    label: string
    icon: {
      name: SemanticICONS
      color: SemanticCOLORS
    }
    onClick: () => void
    hide?: boolean
  }[]
}

const ContextMenu = ({
  label = 'Context menu',
  isLoading = false,
  isDisabled = false,
  items = [],
}: TProps) => (
  <Dropdown
    button
    icon="dropdown"
    text={label}
    pointing="top right"
    loading={isLoading}
    disabled={isDisabled || !items.length || !items.some(item => !item.hide)}
  >
    <Dropdown.Menu>
      {items
        .filter(item => !item.hide)
        .map(({ label, icon, onClick }, i) => (
          <Dropdown.Item key={i} onClick={onClick}>
            <Icon {...icon} />
            <b style={{ position: 'relative', left: '-5px' }}>{label}</b>
          </Dropdown.Item>
        ))}
    </Dropdown.Menu>
  </Dropdown>
)

export default ContextMenu
