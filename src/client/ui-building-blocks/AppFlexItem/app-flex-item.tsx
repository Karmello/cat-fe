import { ReactNode } from 'react'

import styles from './app-flex-item.module.scss'

type Props = {
  children: ReactNode | ReactNode[]
  flexGrow?: number
  textAlign?: 'center' | 'left' | 'right'
}

const AppFlexItem = ({ children, flexGrow = 0, textAlign = 'left' }: Props) => {
  return (
    <div className={styles.appFlexItem} style={{ flexGrow, textAlign }}>
      {children}
    </div>
  )
}

export default AppFlexItem
