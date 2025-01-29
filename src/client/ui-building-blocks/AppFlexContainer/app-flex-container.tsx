import { ReactNode } from 'react'

import styles from './app-flex-container.module.scss'

type Props = {
  children: ReactNode | ReactNode[]
  flexFlow?: 'column' | 'column-reverse' | 'row' | 'row-reverse'
  flexWrap?: 'nowrap' | 'wrap' | 'wrap-reverse'
  justifyContent?:
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'space-between'
    | 'space-around'
    | 'space-evenly'
  alignItems?: 'center' | 'flex-start' | 'flex-end'
  columnGap?: string
  rowGap?: string
}

const AppFlexContainer = ({
  children,
  flexFlow = 'row',
  flexWrap = 'wrap',
  justifyContent = 'flex-start',
  alignItems = 'flex-start',
  columnGap = '0px',
  rowGap = '0px',
}: Props) => {
  return (
    <div
      className={styles.appFlexContainer}
      style={{ flexFlow, flexWrap, justifyContent, alignItems, columnGap, rowGap }}
    >
      {children}
    </div>
  )
}

export default AppFlexContainer
