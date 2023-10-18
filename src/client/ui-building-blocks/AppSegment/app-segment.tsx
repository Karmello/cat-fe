import { ReactNode } from 'react'
import classNames from 'classnames'

import { SEGMENT_SIZE } from '../constants'
import { Size } from '../types'

import styles from './app-segment.module.scss'

type AppSegmentProps = {
  children: ReactNode
  size?: Size
  centered?: boolean
}

const AppSegment = (props: AppSegmentProps) => {
  const { children, size = 'medium', centered = false } = props

  return (
    <div
      className={classNames(styles.appSegment, centered && styles.centered)}
      style={{ maxWidth: SEGMENT_SIZE[size] }}
    >
      {children}
    </div>
  )
}

export default AppSegment
