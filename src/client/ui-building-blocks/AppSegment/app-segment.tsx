import { ReactNode } from 'react'
import classNames from 'classnames'

import { SEGMENT_SIZE } from '../constants'
import { IconName, Size } from '../types'

import AppHeader from '../AppHeader/app-header'
import AppDivider from '../AppDivider/app-divider'

import styles from './app-segment.module.scss'

type AppSegmentProps = {
  children: ReactNode
  size?: Size
  centered?: boolean
  headerText?: string
  headerIconName?: IconName
  headerRightSlot?: ReactNode
}

const AppSegment = (props: AppSegmentProps) => {
  const {
    children,
    size,
    centered = false,
    headerText,
    headerIconName,
    headerRightSlot,
  } = props

  return (
    <div
      className={classNames(styles.appSegment, centered && styles.centered)}
      style={{ maxWidth: size ? SEGMENT_SIZE[size] : '100%' }}
    >
      {headerText && (
        <>
          <AppHeader
            text={headerText}
            iconName={headerIconName}
            rightSlot={headerRightSlot}
          />
          <AppDivider border size="small" />
          <AppDivider size="large" />
        </>
      )}
      {children}
    </div>
  )
}

export default AppSegment
