import { ReactNode } from 'react'
import { Button, Icon, SemanticCOLORS, SemanticICONS } from 'semantic-ui-react'

import styles from './styles.module.css'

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

type Props = {
  children: ReactNode
  menuItems: MenuItem[]
  activeItemIndex: number
  hideMenu?: boolean
}

const FluidMenu = ({ children, menuItems, activeItemIndex, hideMenu = false }: Props) => {
  return (
    <div className={styles.fluidMenu}>
      {!hideMenu && (
        <>
          <div className={styles.menuItems}>
            {menuItems.map(({ label, icon, disabled, hide, onClick }, i) => {
              if (hide) return null

              const onItemClick = () => {
                if (!disabled) {
                  onClick(i)
                }
              }

              return (
                <div className={styles.menuItem} key={i}>
                  <Button
                    basic
                    fluid
                    disabled={disabled}
                    content={label}
                    color={i === activeItemIndex ? 'blue' : undefined}
                    icon={<Icon {...icon} />}
                    onClick={onItemClick}
                  />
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
