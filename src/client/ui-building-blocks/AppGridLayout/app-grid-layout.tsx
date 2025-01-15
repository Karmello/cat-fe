import { ReactNode } from 'react'
import classNames from 'classnames'

import { GridLayoutVariant } from '../types'

import styles from './app-grid-layout.module.scss'

type AppGridLayoutProps = {
  children: ReactNode[]
  variant?: GridLayoutVariant
  justifyContent?: 'center' | 'space-around'
}

const AppGridLayout = (props: AppGridLayoutProps) => {
  const { children, variant = 'relaxed', justifyContent = 'center' } = props

  return (
    <div
      className={classNames(styles.appGridLayout, styles[variant])}
      style={{ justifyContent }}
    >
      {children}
    </div>
  )
}

export default AppGridLayout
