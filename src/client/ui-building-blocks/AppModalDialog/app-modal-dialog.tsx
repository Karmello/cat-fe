import { ReactNode } from 'react'
import classNames from 'classnames'

import { Modal } from 'client/semantic-imports'

import styles from './app-modal-dialog.module.scss'

type Props = {
  id?: string
  open: boolean
  size?: 'tiny' | 'large'
  onClose: () => void
  Header?: ReactNode
  Content: ReactNode
  Actions?: ReactNode
}

const AppModalDialog = ({
  id,
  open,
  size = 'tiny',
  onClose,
  Header,
  Content,
  Actions,
}: Props) => {
  return (
    <div className="appModalDialog">
      <Modal
        className={classNames(styles.appModalDialog, styles[size])}
        data-testid="app-modal-dialog"
        id={id}
        open={open}
        size={size}
        onClose={onClose}
        centered
      >
        <div className={styles.container}>
          {Header && <div className={styles.header}>{Header}</div>}
          <div className={styles.content}>{Content}</div>
          {Actions && <div className={styles.actions}>{Actions}</div>}
        </div>
      </Modal>
    </div>
  )
}

export default AppModalDialog
