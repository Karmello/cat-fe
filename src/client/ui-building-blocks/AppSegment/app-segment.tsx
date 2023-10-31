import { ReactNode } from 'react'
import classNames from 'classnames'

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
    headerSize = 'medium',
    headerIconName,
    headerRightSlot,
  } = props

  return (
    <div
      className={classNames(
        styles.appSegment,
        styles[size],
        centered && classes.centeredItem
      )}
    >
      {headerText && (
        <>
          <AppHeader
            text={headerText}
            size={headerSize}
            iconName={headerIconName}
            rightSlot={headerRightSlot}
          />
          <AppDivider border size="small" />
          <AppDivider />
        </>
      )}
      {children}
      <AppDivider size="large" />
    </div>
  )
}

export default AppSegment
