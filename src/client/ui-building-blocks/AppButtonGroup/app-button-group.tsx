import { ReactNode } from 'react'
import classNames from 'classnames'

import styles from './app-button-group.module.scss'

type AppButtonGroupProps = {
  children: ReactNode[]
  centered?: boolean
  verticalOnMobile?: boolean
}

const AppButtonGroup = (props: AppButtonGroupProps) => {
  const { children, centered = false, verticalOnMobile = false } = props

  return (
    <div
      className={classNames(
        styles.appButtonGroup,
        centered && styles.centered,
        verticalOnMobile && styles.verticalOnMobile
      )}
    >
      {children.map((child, i) => (
        <div key={i}>{child}</div>
      ))}
    </div>
  )
}

export default AppButtonGroup
