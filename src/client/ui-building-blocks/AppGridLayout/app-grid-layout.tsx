import { ReactNode } from 'react'
import classNames from 'classnames'

import { GridLayoutVariant } from '../types'

import styles from './app-grid-layout.module.scss'

type AppGridLayoutProps = {
  children: ReactNode[]
  variant?: GridLayoutVariant
  justifyContent?: 'center' | 'space-around' | 'space-evenly' | 'flex-start'
  alignItems?: 'center'
}

const AppGridLayout = (props: AppGridLayoutProps) => {
  const { children, variant = 'relaxed', justifyContent = 'center', alignItems } = props

  return (
    <div
      className={classNames(styles.appGridLayout, styles[variant])}
      style={{ justifyContent, alignItems }}
    >
      {children}
    </div>
  )
}

export default AppGridLayout
