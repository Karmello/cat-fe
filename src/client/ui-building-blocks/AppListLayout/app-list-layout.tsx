import { ReactNode } from 'react'
import classNames from 'classnames'

import styles from './app-list-layout.module.scss'

type AppListLayoutProps = {
  children: ReactNode[]
  grid?: boolean
}

const AppListLayout = (props: AppListLayoutProps) => {
  const { children, grid = false } = props

  return (
    <div className={classNames(styles.appListLayout, grid && styles.grid)}>
      {children}
    </div>
  )
}

export default AppListLayout
