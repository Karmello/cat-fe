import { ReactNode } from 'react'
import classNames from 'classnames'

import styles from './app-button-group.module.scss'

type AppButtonGroupProps = {
  children: ReactNode[]
  centered?: boolean
  rightAligned?: boolean
  verticalOnMobile?: boolean
}

const AppButtonGroup = (props: AppButtonGroupProps) => {
  const {
    children,
    centered = false,
    rightAligned = false,
    verticalOnMobile = false,
  } = props

  return (
    <div
      className={classNames(
        styles.appButtonGroup,
        centered && styles.centered,
        rightAligned && styles.rightAligned,
        verticalOnMobile && styles.verticalOnMobile
      )}
    >
      {children.map((child, i) => (child ? <div key={i}>{child}</div> : null))}
    </div>
  )
}

export default AppButtonGroup
