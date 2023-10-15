import { ReactNode } from 'react'
import classNames from 'classnames'

import { AppDivider } from 'client/ui-building-blocks'

import styles from './app-divided-layout.module.scss'

type AppDividedLayoutProps = {
  children: ReactNode[]
  border?: boolean
  inverted?: boolean
  autoWrap?: boolean
}

const AppDividedLayout = (props: AppDividedLayoutProps) => {
  const { children, border = false, inverted = false, autoWrap = false } = props

  return (
    <div className={classNames(styles.appDividedLayout, autoWrap && styles.autoWrap)}>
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

export default AppDividedLayout
