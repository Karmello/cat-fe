import { ReactNode } from 'react'
import classNames from 'classnames'

import { AppDivider } from 'client/ui-building-blocks'

import styles from './app-layout.module.scss'

type AppLayoutProps = {
  children: ReactNode[]
  border?: boolean
  inverted?: boolean
  autoWrap?: boolean
}

const AppLayout = (props: AppLayoutProps) => {
  const { children, border = false, inverted = false, autoWrap = false } = props

  return (
    <div className={classNames(styles.appLayout, autoWrap && styles.autoWrap)}>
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
