import { ReactNode } from 'react'

import styles from './app-flex-item.module.scss'

type Props = {
  children: ReactNode | ReactNode[]
  flexGrow?: number
  flexBasis?: string
  textAlign?: 'center' | 'left' | 'right'
  minWidth?: string
  maxWidth?: string
  minHeight?: string
  padding?: string
}

const AppFlexItem = ({
  children,
  flexGrow = 0,
  flexBasis = '',
  textAlign = 'left',
  minWidth = 'initial',
  maxWidth = 'initial',
  minHeight = 'initial',
  padding = 'initial',
}: Props) => {
  return (
    <div
      className={styles.appFlexItem}
      style={{ flexGrow, flexBasis, textAlign, minWidth, maxWidth, minHeight, padding }}
    >
      {children}
    </div>
  )
}

export default AppFlexItem
