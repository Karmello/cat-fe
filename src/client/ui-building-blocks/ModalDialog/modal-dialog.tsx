import { useEffect, FunctionComponent } from 'react'
import { Icon, Modal, Header, Segment, SemanticICONS } from 'semantic-ui-react'

import { useModalDialogContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './modal-dialog.module.scss'

type Props = {
  open: boolean
  iconName: SemanticICONS
  title: string
  onClose: () => void
  Content: FunctionComponent
  Actions: FunctionComponent
}

const ModalDialog = ({ open, iconName, title, onClose, Content, Actions }: Props) => {
  const { closeAllModals } = useModalDialogContext()

  useEffect(() => {
    const callback = () => {
      closeAllModals()
    }
    window.addEventListener('popstate', callback)
    return () => {
      window.removeEventListener('popstate', callback)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Modal
      data-testid="modal-dialog"
      size="tiny"
      centered={true}
      open={open}
      onClose={onClose}
      className={styles.container}
    >
      <Modal.Header
        content={
          <Header
            as="h4"
            icon={<Icon name={iconName} className={globalStyles.icon} />}
            content={title}
            className={globalStyles.text}
          />
        }
        className={styles.header}
      />
      <Modal.Content className={styles.content}>
        <Segment basic>
          <Content />
        </Segment>
      </Modal.Content>
      <Modal.Actions className={styles.actions}>
        <div className={globalStyles.centered}>
          <Actions />
        </div>
      </Modal.Actions>
    </Modal>
  )
}

export default ModalDialog
