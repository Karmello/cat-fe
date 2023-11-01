import { ReactNode } from 'react'
import classNames from 'classnames'

import { IconName, Size } from '../types'

import AppHeader from '../AppHeader/app-header'
import AppDivider from '../AppDivider/app-divider'

import styles from './app-segment.module.scss'
import classes from '../classes.module.scss'

type AppSegmentProps = {
  children: ReactNode
  width?: Size
  centered?: boolean
  headerText?: string
  headerSize?: Size
  headerIconName?: IconName
  headerMarginBottom?: Size
  headerRightSlot?: ReactNode
}

const AppSegment = (props: AppSegmentProps) => {
  const {
    children,
    width,
    centered = false,
    headerText,
    headerSize = 'medium',
    headerIconName,
    headerMarginBottom = 'medium',
    headerRightSlot,
  } = props

  return (
    <div
      className={classNames(
        styles.appSegment,
        styles[width],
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
            dividing
            marginBottom={headerMarginBottom}
          />
        </>
      )}
      {children}
      <AppDivider size="large" />
    </div>
  )
}

export default AppSegment
