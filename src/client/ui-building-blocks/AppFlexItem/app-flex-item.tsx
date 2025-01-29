import { ReactNode } from 'react'

import styles from './app-flex-item.module.scss'

type Props = {
  children: ReactNode | ReactNode[]
  flexGrow?: number
  flexBasis?: string
  textAlign?: 'center' | 'left' | 'right'
  minWidth?: string
  minHeight?: string
  padding?: string
}

const AppFlexItem = ({
  children,
  flexGrow = 0,
  flexBasis = '',
  textAlign = 'left',
  minWidth = 'initial',
  minHeight = 'initial',
  padding = 'initial',
}: Props) => {
  return (
    <div
      className={styles.appFlexItem}
      style={{ flexGrow, flexBasis, textAlign, minWidth, minHeight, padding }}
    >
      {children}
    </div>
  )
}

export default AppFlexItem
