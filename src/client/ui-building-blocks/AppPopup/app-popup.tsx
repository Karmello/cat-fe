import { ReactNode } from 'react'
import { Popup } from 'client/semantic-imports'

import styles from './app-popup.module.scss'

type AppPopupProps = {
  children: ReactNode
  text: string
}

const AppPopup = (props: AppPopupProps) => {
  const { children, text } = props

  if (!text) {
    return children
  }

  return (
    <Popup
      className={styles.appPopup}
      content={text}
      position="top center"
      mouseEnterDelay={0}
      mouseLeaveDelay={0}
      trigger={<div style={{ display: 'inline-block' }}>{children}</div>}
      inverted
      size="large"
    />
  )
}

export default AppPopup
