import { Dropdown, Icon, SemanticICONS, SemanticCOLORS } from 'semantic-ui-react'

type Props = {
  label: string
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
  style?: { [key: string]: unknown }
}

const ContextMenu = ({
  label = 'Context menu',
  items = [],
  isLoading = false,
  isDisabled = false,
  style = {},
}: Props) => (
  <Dropdown
    button
    icon="dropdown"
    text={label}
    pointing="top right"
    loading={isLoading}
    disabled={isLoading || isDisabled || !items.length || !items.some(item => !item.hide)}
    style={style}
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
