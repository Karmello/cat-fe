import { ReactNode } from 'react'
import { Button, Icon, SemanticCOLORS, SemanticICONS } from 'semantic-ui-react'

import globalStyles from 'src/client/styles/globals.module.scss'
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
  imageSrc?: string
  imageHeight?: string
}

const FluidMenu = ({
  children,
  menuItems = [],
  customMenuItems = [],
  activeItemIndex = -1,
  hideMenu = false,
  imageSrc,
  imageHeight,
}: Props) => {
  return (
    <div className={styles.fluidMenu}>
      {!hideMenu && (
        <div className={styles.menu}>
          <div className={styles.menuItems}>
            {menuItems.map(({ label, icon, disabled, hide, onClick }, i) => {
              if (hide) return null

              const onItemClick = () => {
                onClick(i)
              }

              const isActive = activeItemIndex !== -1 && i === activeItemIndex

              return (
                <div className={styles.menuItem} key={i}>
                  <Button
                    data-testid="fluid-menu-btn"
                    fluid
                    disabled={disabled}
                    content={label}
                    icon={<Icon {...icon} className={globalStyles.icon} />}
                    onClick={onItemClick}
                    className={
                      disabled || !isActive
                        ? styles.menuItemBtn
                        : styles.activeMenuItemBtn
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
          {imageSrc && (
            <div className={styles.imageContainer}>
              <img
                src={imageSrc}
                style={{ height: imageHeight, minHeight: imageHeight }}
              />
            </div>
          )}
        </div>
      )}
      <div className={styles.content}>
        <div className={styles.childrenContainer}>{children}</div>
      </div>
    </div>
  )
}

export default FluidMenu
