import { Dropdown, Icon, SemanticICONS, SemanticCOLORS } from 'semantic-ui-react'

type Props = {
  label: string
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
  isDisabled = false,
  items = [],
}: Props) => (
  <Dropdown
    button
    icon="dropdown"
    text={label}
    pointing="top right"
    disabled={isDisabled || !items.length || !items.some(item => !item.hide)}
  >
    <Dropdown.Menu>
      {items
        .filter(item => !item.hide)
        .map((item, i) => (
          <Dropdown.Item key={i} onClick={item.onClick}>
            <Icon {...item.icon} />
            <b style={{ position: 'relative', left: '-5px' }}>{item.label}</b>
          </Dropdown.Item>
        ))}
    </Dropdown.Menu>
  </Dropdown>
)

export default ContextMenu
