import { ReactNode } from 'react'
import classNames from 'classnames'

import { AppDivider } from '..'

import styles from './app-divided-layout.module.scss'

type AppDividedLayoutProps = {
  children: ReactNode[]
  border?: boolean
  inverted?: boolean
  autoWrap?: boolean
  padded?: boolean
}

const AppDividedLayout = (props: AppDividedLayoutProps) => {
  const {
    children,
    border = false,
    inverted = false,
    autoWrap = false,
    padded = false,
  } = props

  return (
    <div
      className={classNames(
        styles.appDividedLayout,
        autoWrap && styles.autoWrap,
        padded && styles.padded
      )}
    >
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
