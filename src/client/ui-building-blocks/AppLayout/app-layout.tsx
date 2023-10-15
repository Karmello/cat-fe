import { ReactNode } from 'react'
import classNames from 'classnames'

import { AppDivider } from 'client/ui-building-blocks'

import styles from './app-layout.module.scss'

type AppLayoutProps = {
  children: ReactNode[]
  border?: boolean
  inverted?: boolean
}

const AppLayout = (props: AppLayoutProps) => {
  const { children, border = false, inverted = false } = props

  return (
    <div className={styles.appLayout}>
      {children.map((child: ReactNode, i: number) => (
        <div
          key={i}
          className={classNames(
            styles.childContainer,
            border && styles.border,
            inverted && styles.inverted
          )}
        >
          <AppDivider />
          {child}
          <AppDivider />
        </div>
      ))}
    </div>
  )
}

export default AppLayout
