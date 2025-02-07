import { ReactNode, useEffect } from 'react'
import classNames from 'classnames'

import { useAppContext } from 'client/hooks'

import AppHeader from '../AppHeader/app-header'
import AppDivider from '../AppDivider/app-divider'

import styles from './app-notifications.module.scss'

type Props = {
  children: ReactNode
  visible: boolean
}

const AppNotifications = ({ children = null, visible = false }: Props) => {
  const { showAppNotifications, setShowAppNotifications } = useAppContext()

  useEffect(() => {
    const listener = () => {
      if (showAppNotifications) {
        setShowAppNotifications(false)
      }
    }
    document.addEventListener('click', listener)
    return () => {
      document.removeEventListener('click', listener)
    }
  }, [showAppNotifications])

  return (
    <div
      className={classNames(styles.appNotifications, visible && styles.visible)}
      onClick={e => e.stopPropagation()}
    >
      <AppDivider size="xxsmall" />
      <AppHeader
        text="You activity"
        size="small"
        centered
        marginBottom="xxsmall"
        color="light"
      />
      <div>{visible ? children : null}</div>
    </div>
  )
}

export default AppNotifications
