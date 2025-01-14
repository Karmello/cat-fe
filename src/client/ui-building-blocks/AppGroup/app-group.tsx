import { ReactElement, cloneElement } from 'react'
import classNames from 'classnames'

import { Alignment, Position, Size } from '../types'

import styles from './app-group.module.scss'

type AppGroupProps = {
  children: ReactElement[]
  alignment?: Alignment
  position?: Position
  fullWidth?: boolean | 'mobile'
  size?: Size
  gapSize?: Size
}

const AppGroup = (props: AppGroupProps) => {
  const {
    children,
    alignment = 'horizontal',
    position = 'left',
    fullWidth = false,
    size,
    gapSize = 'xsmall',
  } = props

  return (
    <div
      className={classNames(
        styles.appGroup,
        styles[alignment],
        styles[gapSize],
        fullWidth
          ? fullWidth === 'mobile'
            ? styles.fullWidthMobile
            : styles.fullWidth
          : undefined,
        styles[position]
      )}
    >
      {children.map((child, i) =>
        child ? (
          <div key={i}>{cloneElement(child, { size, position, fullWidth })}</div>
        ) : null
      )}
    </div>
  )
}

export default AppGroup
