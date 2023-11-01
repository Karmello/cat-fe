import { ReactNode } from 'react'
import classNames from 'classnames'

import { Size } from '../types'

import styles from './app-group.module.scss'

type AppGroupProps = {
  children: ReactNode[]
  gapSize?: Size
  centered?: boolean
  rightAligned?: boolean
  verticalOnMobile?: boolean
}

const AppGroup = (props: AppGroupProps) => {
  const {
    children,
    gapSize = 'small',
    centered = false,
    rightAligned = false,
    verticalOnMobile = false,
  } = props

  return (
    <div
      className={classNames(
        styles.appGroup,
        styles[gapSize],
        centered && styles.centered,
        rightAligned && styles.rightAligned,
        verticalOnMobile && styles.verticalOnMobile
      )}
    >
      {children.map((child, i) => (child ? <div key={i}>{child}</div> : null))}
    </div>
  )
}

export default AppGroup
