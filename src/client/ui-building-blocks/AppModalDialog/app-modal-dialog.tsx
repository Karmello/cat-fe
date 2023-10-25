import { FunctionComponent } from 'react'
import classNames from 'classnames'

import { Modal } from 'client/semantic-imports'
import { AppHeader, IconName } from 'client/ui-building-blocks'

import styles from './app-modal-dialog.module.scss'

type Props = {
  id?: string
  open: boolean
  size?: 'tiny' | 'large'
  onClose: () => void
  header?: {
    title: string
    iconName: IconName
  }
  Content: FunctionComponent
  Actions?: FunctionComponent
}

const AppModalDialog = ({
  id,
  open,
  size = 'tiny',
  onClose,
  header,
  Content,
  Actions,
}: Props) => {
  return (
    <Modal
      data-testid="app-modal-dialog"
      id={id}
      open={open}
      size={size}
      onClose={onClose}
      centered
    >
      <div className={classNames(styles.appModalDialog, styles[size])}>
        {header && (
          <div className={styles.header}>
            <AppHeader text={header.title} iconName={header.iconName} />
          </div>
        )}
        <div className={styles.content}>
          <Content />
        </div>
        {Actions && (
          <div className={styles.actions}>
            <Actions />
          </div>
        )}
      </div>
    </Modal>
  )
}

export default AppModalDialog
