import { ReactNode } from 'react'
import { Button, Icon, SemanticCOLORS, SemanticICONS } from 'semantic-ui-react'

import styles from './fluid-menu.module.scss'

type MenuItem = {
  label: string
  icon: {
    name: SemanticICONS
    color: SemanticCOLORS
  } | null
  disabled?: boolean
  hide?: boolean
  onClick: (itemIndex: number) => void
}

type CustomMenuItem = {
  node: ReactNode
  hide?: boolean
}

type Props = {
  children: ReactNode
  menuItems?: MenuItem[]
  customMenuItems?: CustomMenuItem[]
  activeItemIndex?: number
  hideMenu?: boolean
}

const FluidMenu = ({
  children,
  menuItems = [],
  customMenuItems = [],
  activeItemIndex = -1,
  hideMenu = false,
}: Props) => {
  return (
    <div className={styles.fluidMenu}>
      {!hideMenu && (
        <>
          <div className={styles.menuItems}>
            {menuItems.map(({ label, icon, disabled, hide, onClick }, i) => {
              if (hide) return null

              const onItemClick = () => {
                onClick(i)
              }

              return (
                <div className={styles.menuItem} key={i}>
                  <Button
                    data-testid="fluid-menu-btn"
                    fluid
                    disabled={disabled}
                    content={label}
                    icon={<Icon {...icon} />}
                    onClick={onItemClick}
                    className={
                      activeItemIndex !== -1 && i === activeItemIndex
                        ? styles.activeMenuItemBtn
                        : styles.menuItemBtn
                    }
                  />
                </div>
              )
            })}
            {customMenuItems.map(({ node, hide }, i) => {
              if (hide) return null
              return (
                <div className={styles.menuItem} key={i}>
                  {node}
                </div>
              )
            })}
          </div>
          <div className={styles.divider} />
        </>
      )}
      <div className={styles.content}>{children}</div>
    </div>
  )
}

export default FluidMenu
