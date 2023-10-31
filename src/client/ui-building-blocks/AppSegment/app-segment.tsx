import { ReactNode } from 'react'
import classNames from 'classnames'

import { SEGMENT_SIZE } from '../constants'
import { IconName, Size } from '../types'

import AppHeader from '../AppHeader/app-header'
import AppDivider from '../AppDivider/app-divider'

import styles from './app-segment.module.scss'
import classes from '../classes.module.scss'

type AppSegmentProps = {
  children: ReactNode
  size?: Size
  centered?: boolean
  headerText?: string
  headerSize?: Size
  headerIconName?: IconName
  headerRightSlot?: ReactNode
}

const AppSegment = (props: AppSegmentProps) => {
  const {
    children,
    size,
    centered = false,
    headerText,
    headerSize = 'S3',
    headerIconName,
    headerRightSlot,
  } = props

  return (
    <div
      className={classNames(styles.appSegment, centered && classes.centeredItem)}
      style={{ maxWidth: size ? SEGMENT_SIZE[size] : '100%' }}
    >
      {headerText && (
        <>
          <AppHeader
            text={headerText}
            size={headerSize}
            iconName={headerIconName}
            rightSlot={headerRightSlot}
          />
          <AppDivider border size="S2" />
          <AppDivider />
        </>
      )}
      {children}
      <AppDivider size="S4" />
    </div>
  )
}

export default AppSegment
