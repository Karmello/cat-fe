import { ReactNode, useState } from 'react'
import { Button, Icon, SemanticCOLORS, SemanticICONS } from 'semantic-ui-react'
import isArray from 'lodash/isArray'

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
  children: ReactNode[] | ReactNode
  menuItems?: MenuItem[]
  customMenuItems?: CustomMenuItem[]
  defaultItemIndex?: number
  hideMenu?: boolean
  imageSrc?: string
  imageHeight?: string
}

const FluidMenu = ({
  children,
  menuItems = [],
  customMenuItems = [],
  defaultItemIndex = -1,
  hideMenu = false,
  imageSrc,
  imageHeight,
}: Props) => {
  const [activeItemIndex, setActiveItemIndex] = useState<number>(defaultItemIndex)

  return (
    <div data-testid="fluid-menu" className={styles.fluidMenu}>
      {!hideMenu && (
        <div className={styles.menu}>
          <div className={styles.menuItems}>
            {menuItems.map(({ label, icon, disabled, hide, onClick }, i) => {
              if (hide) return null

              const onItemClick = () => {
                setActiveItemIndex(i)
                onClick(i)
              }

              const isActive = activeItemIndex !== -1 && i === activeItemIndex

              return (
                <div data-testid="menu-item" key={i} className={styles.menuItem}>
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
                <div data-testid="custom-menu-item" className={styles.menuItem} key={i}>
                  {node}
                </div>
              )
            })}
          </div>
          {imageSrc && (
            <div data-testid="image-container" className={styles.imageContainer}>
              <img
                src={imageSrc}
                style={{ height: imageHeight, minHeight: imageHeight }}
              />
            </div>
          )}
        </div>
      )}
      <div className={styles.content}>
        {isArray(children) ? (
          children.map(
            (child, i) =>
              i === activeItemIndex && (
                <div key={i} className={styles.childrenContainer}>
                  {child}
                </div>
              )
          )
        ) : (
          <div className={styles.childrenContainer}>{children}</div>
        )}
      </div>
    </div>
  )
}

export default FluidMenu
