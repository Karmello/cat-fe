import { ReactNode, useState } from 'react'
import classNames from 'classnames'

import { MODAL_DIALOG_ENTER_MS } from 'client/utils'
import { Modal, TransitionablePortal } from 'client/semantic-imports'
import { AppDivider, AppLoader } from 'client/ui-building-blocks'

import styles from './app-modal-dialog.module.scss'

type Props = {
  id?: string
  open: boolean
  loading?: boolean
  size?: 'tiny' | 'large'
  onClose: () => void
  Header?: ReactNode
  Content: ReactNode
  Actions?: ReactNode
}

const AppModalDialog = ({
  id,
  open,
  loading = false,
  size = 'tiny',
  onClose,
  Header,
  Content,
  Actions,
}: Props) => {
  const [duration, setDuration] = useState<number>(MODAL_DIALOG_ENTER_MS)

  const onAnimationStart = () => {
    setTimeout(() => {
      setDuration(0)
    }, MODAL_DIALOG_ENTER_MS)
  }

  return (
    <TransitionablePortal
      open
      transition={{ animation: 'scale', duration }}
      onStart={onAnimationStart}
    >
      <Modal
        className={classNames(styles.appModalDialog, styles[size])}
        data-testid="app-modal-dialog"
        id={id}
        open={open}
        size={size}
        onClose={onClose}
        centered
      >
        <AppLoader active={loading}>
          <div className={styles.container}>
            {Header && <div className={styles.header}>{Header}</div>}
            <div id="app-modal-content" className={styles.content}>
              {Content}
              <AppDivider />
            </div>
            {Actions && <div className={styles.actions}>{Actions}</div>}
          </div>
        </AppLoader>
      </Modal>
    </TransitionablePortal>
  )
}

export default AppModalDialog
