import { ReactNode } from 'react'
import { Button, Icon, SemanticCOLORS, SemanticICONS, Divider } from 'semantic-ui-react'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './fluid-menu.module.scss'

import surveyEditImg from 'src/client/assets/survey-edit.png'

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
}

const FluidMenu = ({
  children,
  menuItems = [],
  customMenuItems = [],
  activeItemIndex = -1,
  hideMenu = false,
  imageSrc,
}: Props) => {
  return (
    <div className={styles.fluidMenu}>
      {!hideMenu && (
        <div>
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
                    className={isActive ? styles.activeMenuItemBtn : styles.menuItemBtn}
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
          {/* <div className={styles.divider} /> */}
          {imageSrc && (
            <div className={styles.imageContainer}>
              <img src={imageSrc} />
            </div>
          )}
        </div>
      )}
      <div className={styles.content}>{children}</div>
    </div>
  )
}

export default FluidMenu
